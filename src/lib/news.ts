import { getCollection, render } from 'astro:content';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { getPeople, personHref } from './data';

export interface NewsEntry {
  key: string;
  date: Date;
  when: string;
  title: string;
  link?: string;
  Content?: AstroComponentFactory;
  people: { name: string; href?: string }[];
}

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** News items from src/content/news, newest first. */
export async function getNews({ body = true } = {}): Promise<NewsEntry[]> {
  const byId = new Map((await getPeople()).map((p) => [p.id, p]));
  const items = await Promise.all(
    (await getCollection('news')).map(async (n) => ({
      key: n.id,
      date: n.data.date,
      when: fmt.format(n.data.date),
      title: n.data.title,
      link: n.data.link,
      Content: body ? ((await render(n)).Content as AstroComponentFactory) : undefined,
      people: n.data.people
        .map((r) => byId.get(r.id))
        .filter((p) => p !== undefined)
        .map((p) => ({ name: p.data.name, href: personHref(p) })),
    })),
  );
  return items.sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.title.localeCompare(b.title));
}
