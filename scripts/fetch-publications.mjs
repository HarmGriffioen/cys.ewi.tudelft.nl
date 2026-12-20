#!/usr/bin/env node
/**
 * Fetch the group's publications and write src/data/publications.json.
 *
 * Primary source: DBLP, through its SPARQL endpoint (sparql.dblp.org; dblp.org itself
 * blocks scripts). Each person is found by `dblp:` (a DBLP pid such as 245/4471) or else
 * by `orcid:`. DBLP gives titles, the full author list in order, and the venue.
 *
 * Fallback, only when DBLP does not answer at all: ORCID works, with venues and authors
 * filled in from OpenAlex.
 *
 * Never fails the build: if every source is unreachable, the existing
 * publications.json is kept as is.
 *
 * Usage: node scripts/fetch-publications.mjs
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { classifyVenue, dblpVenue, NOT_A_VENUE } from '../src/data/venues.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const PEOPLE_DIR = join(ROOT, 'src/content/people');
const OUT = join(ROOT, 'src/data/publications.json');

/** Oldest year to include. */
const SINCE = 2018;
/** Only these roles contribute publication lists (PhD work appears via their supervisors). */
const ROLES = new Set(['faculty', 'postdoc']);
const KEEP_TYPES = new Set(['journal-article', 'conference-paper', 'book-chapter', 'article', 'inproceedings', 'dblp']);
const NOT_A_PAPER = /(welcome message|message from the|^front matter|^preface|^editorial|^table of contents|^proceedings of)/i;

const UA = 'cys-ewi-tudelft-nl publications fetcher (+https://cys.ewi.tudelft.nl)';

async function getJSON(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json', ...headers } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const type = res.headers.get('content-type') ?? '';
  if (!type.includes('json')) throw new Error(`not JSON (${type}) from ${url}`);
  return res.json();
}

async function readPeople() {
  const files = (await readdir(PEOPLE_DIR)).filter((f) => f.endsWith('.md'));
  const people = [];
  for (const f of files) {
    const text = await readFile(join(PEOPLE_DIR, f), 'utf8');
    const m = text.match(/^---\n([\s\S]*?)\n---/);
    if (!m) continue;
    const data = parse(m[1]);
    people.push({ slug: f.replace(/\.md$/, ''), ...data });
  }
  return people;
}

const norm = (s) =>
  (s ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

async function fromOrcid(person) {
  const data = await getJSON(`https://pub.orcid.org/v3.0/${person.orcid}/works`);
  const out = [];
  for (const group of data.group ?? []) {
    const w = group['work-summary']?.[0];
    if (!w) continue;
    const ids = [...(group['external-ids']?.['external-id'] ?? []), ...(w['external-ids']?.['external-id'] ?? [])];
    const doi = ids.find((e) => e['external-id-type'] === 'doi')?.['external-id-value'];
    out.push({
      title: w.title?.title?.value,
      year: Number(w['publication-date']?.year?.value) || undefined,
      type: w.type,
      venue: w['journal-title']?.value,
      doi: doi ? doi.toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '') : undefined,
      url: w.url?.value,
    });
  }
  return out;
}

const DBLP_SPARQL = 'https://sparql.dblp.org/sparql';

async function sparql(query) {
  const res = await fetch(DBLP_SPARQL, {
    method: 'POST',
    headers: {
      'User-Agent': UA,
      Accept: 'application/sparql-results+json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ query }),
  });
  if (!res.ok) throw new Error(`dblp sparql ${res.status}`);
  return (await res.json()).results.bindings;
}

/** A person's DBLP URI, from the `dblp:` pid or else from their ORCID. */
async function dblpPerson(person) {
  if (person.dblp) return `https://dblp.org/pid/${person.dblp}`;
  if (!person.orcid) return undefined;
  const rows = await sparql(
    `PREFIX dblp: <https://dblp.org/rdf/schema#>
     SELECT ?p WHERE { ?p dblp:orcid <https://orcid.org/${person.orcid}> } LIMIT 1`,
  );
  return rows[0]?.p.value;
}

/** DBLP appends a number to tell people with the same name apart ("Jane Doe 0001"). */
const dblpName = (n) => n.replace(/\s\d{4}$/, '');

async function fromDblp(person) {
  const uri = await dblpPerson(person);
  if (!uri) throw new Error('not found in dblp');
  const rows = await sparql(
    `PREFIX dblp: <https://dblp.org/rdf/schema#>
     SELECT ?pub ?title ?year ?venue ?doi ?ord ?name WHERE {
       ?pub dblp:authoredBy <${uri}> ; dblp:title ?title ; dblp:yearOfPublication ?year .
       { ?pub a dblp:Inproceedings } UNION { ?pub a dblp:Article }
       OPTIONAL { ?pub dblp:publishedIn ?venue }
       OPTIONAL { ?pub dblp:doi ?doi }
       ?pub dblp:hasSignature ?sig . ?sig dblp:signatureOrdinal ?ord ; dblp:signatureDblpName ?name .
     }`,
  );
  const byPub = new Map();
  for (const r of rows) {
    const key = r.pub.value;
    const e =
      byPub.get(key) ??
      byPub
        .set(key, {
          key,
          title: r.title.value.replace(/\.$/, ''),
          year: Number(r.year.value),
          type: 'dblp',
          venue: r.venue?.value,
          doi: r.doi?.value.toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, ''),
          url: r.doi?.value ?? key,
          names: new Map(),
        })
        .get(key);
    e.names.set(Number(r.ord.value), dblpName(r.name.value));
  }
  return [...byPub.values()]
    .filter((e) => !/\/(journals\/corr|journals\/iacr)\//.test(e.key))
    .map(({ names, ...e }) => ({ ...e, authors: [...names].sort((x, y) => x[0] - y[0]).map((x) => x[1]) }));
}

async function openAlexByDoi(dois) {
  const map = new Map();
  for (let i = 0; i < dois.length; i += 50) {
    const chunk = dois.slice(i, i + 50);
    const url =
      'https://api.openalex.org/works?per-page=50&select=doi,title,publication_year,primary_location,authorships&filter=doi:' +
      chunk.map(encodeURIComponent).join('|');
    try {
      const data = await getJSON(url);
      for (const w of data.results ?? []) {
        const doi = w.doi?.toLowerCase().replace('https://doi.org/', '');
        if (doi) map.set(doi, w);
      }
    } catch (e) {
      console.warn(`  openalex: ${e.message}`);
    }
  }
  return map;
}

/** For works without a DOI match, look the title up in OpenAlex and accept only an exact title match. */
async function openAlexByTitle(entries) {
  const map = new Map();
  for (const e of entries) {
    const q = norm(e.title);
    if (q.length < 12) continue;
    const url =
      'https://api.openalex.org/works?per-page=3&select=doi,title,publication_year,primary_location,authorships&filter=title.search:' +
      encodeURIComponent(q.replace(/ /g, ' '));
    try {
      const data = await getJSON(url);
      const hit = (data.results ?? []).find((w) => norm(w.title) === q);
      if (hit) map.set(e, hit);
    } catch (err) {
      console.warn(`  openalex title: ${err.message}`);
    }
  }
  return map;
}

/** Remove LaTeX and markup remnants that some sources leave in titles. */
const cleanTitle = (t) =>
  t
    .replace(/<[^>]+>/g, '')
    .replace(/\$\\?\{?\\?\$?\{?([^$}]*)\\?\}?\$?\}?\$/g, '$1')
    .replace(/[{}$\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

async function main() {
  const people = (await readPeople()).filter((p) => ROLES.has(p.role) && (p.orcid || p.dblp));
  const merged = new Map();
  let okSources = 0;

  // DBLP first. Fall back to ORCID only when DBLP does not answer at all, so the list
  // keeps one consistent source.
  const dblpLists = new Map();
  for (const person of people) {
    try {
      dblpLists.set(person.slug, await fromDblp(person));
    } catch (e) {
      console.warn(`  dblp ${person.slug}: ${e.message}`);
    }
  }
  const useDblp = dblpLists.size > 0;
  console.log(useDblp ? `  source: dblp (${dblpLists.size} people)` : '  source: orcid + openalex (dblp unreachable)');

  for (const person of people) {
    const lists = [];
    if (useDblp) {
      if (dblpLists.has(person.slug)) {
        lists.push(dblpLists.get(person.slug));
        okSources++;
      }
    } else if (person.orcid) {
      try {
        lists.push(await fromOrcid(person));
        okSources++;
      } catch (e) {
        console.warn(`  orcid ${person.slug}: ${e.message}`);
      }
    }
    for (const w of lists.flat()) {
      if (!w.title || !w.year || w.year < SINCE) continue;
      if (w.type && !KEEP_TYPES.has(w.type)) continue;
      if (NOT_A_PAPER.test(w.title.trim())) continue;
      const key = w.doi ?? `t:${norm(w.title)}`;
      const altKey = `t:${norm(w.title)}`;
      const existing = merged.get(key) ?? merged.get(altKey);
      if (existing) {
        existing.members.add(person.slug);
        existing.doi ??= w.doi;
        existing.venue ??= w.venue;
        existing.url ??= w.url;
        if (!existing.authors?.length && w.authors?.length) existing.authors = w.authors;
      } else {
        const entry = { ...w, members: new Set([person.slug]) };
        merged.set(key, entry);
        if (key !== altKey) merged.set(altKey, entry);
      }
    }
    console.log(`  ${person.slug}: ${lists.flat().length} works`);
  }

  if (okSources === 0) {
    console.warn('No publication source reachable; keeping existing publications.json.');
    return;
  }

  const entries = [...new Set(merged.values())];
  let alex = new Map();
  let byTitle = new Map();
  if (!useDblp) {
    alex = await openAlexByDoi(entries.map((e) => e.doi).filter(Boolean));
    const missing = entries.filter((e) => !(e.doi && alex.has(e.doi)) && !e.authors?.length);
    byTitle = await openAlexByTitle(missing);
    console.log(`  openalex: ${alex.size} by DOI, ${byTitle.size} of ${missing.length} by title`);
  }

  const publications = entries
    .map((e) => {
      const a = (e.doi ? alex.get(e.doi) : undefined) ?? byTitle.get(e);
      const doi = e.doi ?? a?.doi?.toLowerCase().replace('https://doi.org/', '');
      // Prefer a real venue: OpenAlex sometimes matches the arXiv preprint instead of the published paper.
      const candidates = [a?.primary_location?.source?.display_name, e.venue].filter(Boolean);
      const venueName = candidates.find((n) => !NOT_A_VENUE.test(n)) ?? candidates[0] ?? '';
      const v = (e.key && dblpVenue(e.key, venueName)) || classifyVenue(venueName);
      return {
        id: doi ?? norm(e.title).slice(0, 80).replace(/ /g, '-'),
        title: cleanTitle(e.title),
        year: e.year,
        venue: v.short,
        venueFull: venueName || undefined,
        tier: v.tier,
        authors: a?.authorships?.map((x) => x.author?.display_name).filter(Boolean) ?? e.authors ?? [],
        members: [...e.members].sort(),
        doi,
        url: doi ? `https://doi.org/${doi}` : e.url,
      };
    })
    .filter((p) => p.venue)
    .sort((x, y) => y.year - x.year || x.title.localeCompare(y.title));

  await writeFile(
    OUT,
    JSON.stringify({ generatedAt: new Date().toISOString(), since: SINCE, publications }, null, 2) + '\n',
  );
  console.log(`Wrote ${publications.length} publications to src/data/publications.json`);
}

main().catch((e) => {
  console.warn(`Publication fetch failed: ${e.message}. Keeping existing data.`);
});
