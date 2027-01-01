import type { APIRoute } from 'astro';
import { withBase } from '../utils/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? 'https://so123456789.github.io').replace(/\/+$/, '');
  const sitemapUrl = new URL(withBase('sitemap.xml'), `${origin}/`).toString();

  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
