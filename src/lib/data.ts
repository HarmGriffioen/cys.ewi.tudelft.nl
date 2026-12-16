import { getCollection, type CollectionEntry } from 'astro:content';
import pubsData from '../data/publications.json';
import { TIERS } from '../data/venues.mjs';

export type Person = CollectionEntry<'people'>;
export type Area = CollectionEntry<'areas'>;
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
 * Decide whether an author string from OpenAlex/DBLP is one of our members.
 * Matches on last name plus first initial, accent-insensitive.
 */
export function makeMemberMatcher(people: Person[]) {
  const fold = (s: string) =>
    s
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
  const keys = people.map((p) => {
    const parts = fold(p.data.name).split(/\s+/);
    return { first: parts[0][0], last: fold(lastName(p.data.name)), slug: p.id };
  });
  return (author: string): string | undefined => {
    const a = fold(author).replace(/[.,]/g, ' ');
    const tokens = a.split(/\s+/).filter(Boolean);
    for (const k of keys) {
      if (tokens.includes(k.last) && tokens[0]?.[0] === k.first) return k.slug;
    }
    return undefined;
  };
}
