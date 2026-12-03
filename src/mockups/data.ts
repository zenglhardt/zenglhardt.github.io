import { getCollection, getEntry, render } from 'astro:content';

export async function loadAll() {
  const pubs = (await getCollection('publications')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const news = (await getCollection('news')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const newsRendered = await Promise.all(news.map(async (n) => ({ n, ...(await render(n)) })));
  const about = await getEntry('pages', 'about');
  const { Content: About } = await render(about!);
  return { pubs, news: newsRendered, About };
}

/** "Proceedings of ... (IMWUT), 2024" -> "IMWUT 2024" */
export function shortVenue(venue: string, date: Date) {
  const m = venue.match(/\(([^)]+)\)/);
  const year = date.getUTCFullYear();
  if (m) return `${m[1]} ${year}`;
  if (/arxiv/i.test(venue)) return `arXiv ${year}`;
  return `${venue.split(',')[0]}`;
}

export const fmtMonth = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
