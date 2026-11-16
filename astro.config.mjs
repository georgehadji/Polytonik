import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://polytonik.co',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'el'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
