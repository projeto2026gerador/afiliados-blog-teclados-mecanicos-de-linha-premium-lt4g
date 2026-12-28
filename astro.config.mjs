import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://afiliados-blog-teclados-mecanicos-de-linha-premium-lt4g.pages.dev',
	integrations: [sitemap()],
});