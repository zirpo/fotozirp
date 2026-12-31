import { getCollection } from 'astro:content';
import { getAllNotes } from './notes';

// Every bin on the site: gallery posts in the category plus marked frames of Field Notes entries.
export async function getBins() {
  const posts = await getCollection('posts', ({ data }) => data.category === 'muelltonnen');
  const file = (src: string) => src.split('/').pop();
  const seen = new Set(posts.map((p) => file(p.data.image)));
  const fromNotes = (await getAllNotes()).flatMap((note) =>
    note.data.bins
      .filter((src) => !seen.has(file(src)))
      .map((src) => ({ data: { title: note.data.title, image: src, date: note.data.date } as (typeof posts)[number]['data'] })),
  );
  return [...posts, ...fromNotes];
}
