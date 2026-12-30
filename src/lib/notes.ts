import { getCollection } from 'astro:content';

// Drafts are only built for previews (DRAFTS=1), never for the live site.
export async function getNotes() {
  const all = await getCollection('notes', ({ data }) => !data.draft || process.env.DRAFTS === '1');
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
