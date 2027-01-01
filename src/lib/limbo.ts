import { getCollection } from 'astro:content';

// Posts without a category were never really chosen: they wait in the Archive until deleted.
export const getLimbo = () => getCollection('posts', ({ data }) => !data.category);
