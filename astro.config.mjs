// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://moshimosonae.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/og/') && !p.includes('/404') })],
  build: { inlineStylesheets: 'always' },
});
