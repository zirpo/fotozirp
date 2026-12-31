import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
	// This loader tells Astro exactly where your Markdown files are!
	loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		// full URL, or /path in local previews; anything else would be a broken image
		image: z.string().regex(/^(https:\/\/|\/)/),
		category: z.string().optional(),
		camera: z.string().optional(),
		lens: z.string().optional(),
		iso: z.union([z.string(), z.number()]).optional(),
		aperture: z.string().optional(),
		shutter: z.string().optional(),
	}),
});

// Field Notes: one entry per outing
const notes = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		draft: z.boolean().default(false),
		cover: z.string(),
		photos: z.array(z.string()),
		// frames of this entry that also belong on /muelltonnen/
		bins: z.array(z.string()).default([]),
		// entry from the archive: only month and year are known
		archive: z.boolean().default(false),
		facts: z.array(z.object({ label: z.string(), text: z.string() })),
	}),
});

export const collections = { posts, notes };
