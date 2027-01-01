// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://zirpography.zirpozett.workers.dev',
	integrations: [sitemap()],
	redirects: { '/photos': '/archive/limbo/' },
	vite: {
		// no inlined scripts: the CSP in public/_headers only allows script files
		build: { assetsInlineLimit: 0 },
		plugins: [tailwindcss()],
	},
});
