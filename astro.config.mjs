import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const DEFAULT_SITE = 'https://so123456789.github.io';
const DEFAULT_BASE = '/SouhaylHersi_Portfolio';

function resolveCustomDomain() {
  const envDomain = process.env.CUSTOM_DOMAIN?.trim();
  if (envDomain) {
    return envDomain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  }

  const cnamePath = fileURLToPath(new URL('./public/CNAME', import.meta.url));
  if (fs.existsSync(cnamePath)) {
    const firstLine = fs
      .readFileSync(cnamePath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find(Boolean);
    if (firstLine) {
      return firstLine.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    }
  }

  return null;
}

const customDomain = resolveCustomDomain();

export default defineConfig({
  site: customDomain ? `https://${customDomain}` : DEFAULT_SITE,
  base: customDomain ? '/' : DEFAULT_BASE,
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
