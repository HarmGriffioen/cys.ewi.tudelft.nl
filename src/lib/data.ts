import { getCollection, type CollectionEntry } from 'astro:content';
import pubsData from '../data/publications.json';
import { TIERS } from '../data/venues.mjs';

export type Person = CollectionEntry<'people'>;
export type Area = CollectionEntry<'areas'>;
export type Alumnus = CollectionEntry<'alumni'>;
export type AreaKey = Area['id'];

export interface Publication {
  id: string;
  title: string;
  year: number;
  venue: string;
  venueFull?: string;
  tier: number;
  authors: string[];
  members: string[];
  doi?: string;
  url?: string;
}

const ROLE_ORDER = { faculty: 0, postdoc: 1, phd: 2, support: 3 } as const;

export const ROLE_TITLES = {
  faculty: 'Faculty',
  postdoc: 'Postdoctoral researchers',
  phd: 'PhD candidates',
  support: 'Support',
} as const;

export async function getPeople(): Promise<Person[]> {
  const people = await getCollection('people');
  return people.sort(
    (a, b) =>
      ROLE_ORDER[a.data.role] - ROLE_ORDER[b.data.role] ||
      a.data.order - b.data.order ||
      lastName(a.data.name).localeCompare(lastName(b.data.name)),
  );
}

/** Former members, most recent first. */
export async function getAlumni(): Promise<Alumnus[]> {
  const endYear = (y?: string) => Number(y?.match(/(\d{4})\D*$/)?.[1] ?? 0);
  return (await getCollection('alumni')).sort(
    (a, b) => endYear(b.data.years) - endYear(a.data.years) || lastName(a.data.name).localeCompare(lastName(b.data.name)),
  );
}

export async function getAreas(): Promise<Area[]> {
  return (await getCollection('areas')).sort((a, b) => a.data.number - b.data.number);
}

export function lastName(name: string): string {
  const parts = name.trim().split(/\s+/);
  // Spanish double surnames: "Jesús María Gómez Moreno" sorts on "Gómez".
  return parts.length > 3 ? parts[parts.length - 2] : parts[parts.length - 1];
}

/** Where a person's card links to. */
/** Prefix a site path ("/people/") with the deploy base path. Use for every internal link. */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}

export function personHref(p: Person): string | undefined {
  return p.data.homepage ?? p.data.profile;
}

export function inArea(p: Person, area: string): boolean {
  return p.data.areas.includes(area as never);
}

export const publications: Publication[] = pubsData.publications as Publication[];
export const pubsSince: number = pubsData.since;
export { TIERS };

/**
 * Decide whether an author string from OpenAlex/DBLP is one of our members or alumni.
 * Matches on last name plus first initial, accent-insensitive.
 */
export function makeMemberMatcher(people: { id: string; data: { name: string; aliases?: string[] } }[]) {
  const fold = (s: string) =>
    s
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
  // One key per name a person publishes under. The family name is the last word
  // ("van der Ham" must not match "van der Lubbe"), plus the first initial.
  const keys = people.flatMap((p) =>
    [p.data.name, ...(p.data.aliases ?? [])].map((n) => {
      const parts = fold(n).replace(/[.,]/g, ' ').split(/\s+/).filter(Boolean);
      // Four-word names have a two-word family name ("Gómez Moreno", "den Berg"): require both.
      const family = parts.length > 3 ? parts.slice(-2) : parts.slice(-1);
      return { first: parts[0][0], family, slug: p.id };
    }),
  );
  return (author: string): string | undefined => {
    const a = fold(author).replace(/[.,]/g, ' ');
    const tokens = a.split(/\s+/).filter(Boolean);
    for (const k of keys) {
      const tail = tokens.slice(-k.family.length);
      if (tokens[0]?.[0] === k.first && k.family.every((w, i) => tail[i] === w)) return k.slug;
    }
    return undefined;
  };
}
