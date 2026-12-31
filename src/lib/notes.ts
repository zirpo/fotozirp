import { getCollection } from 'astro:content';

// Drafts are only built for previews (DRAFTS=1), never for the live site.
// Field Notes are current outings, the Archive holds older material.
export async function getAllNotes() {
  const all = await getCollection('notes', ({ data }) => !data.draft || process.env.DRAFTS === '1');
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const getNotes = async () => (await getAllNotes()).filter((n) => !n.data.archive);
export const getArchive = async () => (await getAllNotes()).filter((n) => n.data.archive);
