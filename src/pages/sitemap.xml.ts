import type { APIRoute } from 'astro';
import { withBase } from '../utils/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? 'https://so123456789.github.io').replace(/\/+$/, '');
  const resolveUrl = (path: string) => new URL(withBase(path), `${origin}/`).toString();

  const enUrl = resolveUrl('');
  const frUrl = resolveUrl('fr/');
  const lastmod = new Date().toISOString().slice(0, 10);

  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="fr" href="${frUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
  ].join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    '  <url>',
    `    <loc>${enUrl}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    alternates,
    '  </url>',
    '  <url>',
    `    <loc>${frUrl}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    alternates,
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
