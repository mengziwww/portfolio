import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// English at the root, French and Chinese under /fr/ and /zh/ (see src/lib/lang.ts).
// Served from her own domain, menghanli.art (GitHub Pages custom domain).
export default defineConfig({
  site: 'https://menghanli.art',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', zh: 'zh' } },
    }),
  ],
  redirects: {
    '/works/the-end-of-the-world': '/works/rebirth-of-the-world',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
