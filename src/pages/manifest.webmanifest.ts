import type { APIRoute } from 'astro';
import { withBase } from '../utils/paths';

export const GET: APIRoute = () => {
  const manifest = {
    name: 'Souhayl Hersi — Software Engineering Portfolio',
    short_name: 'Souhayl Hersi',
    description:
      'Bilingual (EN/FR) portfolio of Souhayl Hersi — Software Developer Co-op at Transport Canada & uOttawa Software Engineering student.',
    start_url: withBase(''),
    scope: withBase(''),
    display: 'standalone',
    background_color: '#010F20',
    theme_color: '#010F20',
    icons: [
      {
        src: withBase('favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: withBase('apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };

  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
};
