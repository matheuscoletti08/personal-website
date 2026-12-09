import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://coletti.is-a.dev',
	integrations: [sitemap()],
	vite: {
		server: {
			allowedHosts: ['.trycloudflare.com', 'localhost'],
		},
	},

	i18n: {
		defaultLocale: 'pt',
		locales: ['en', 'pt'],
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});
