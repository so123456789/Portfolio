import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://so123456789.github.io',
  base: '/SouhaylHersi_Portfolio',
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
