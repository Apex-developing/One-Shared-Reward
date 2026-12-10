import type { APIRoute } from 'astro';
import { SITE_META } from '@/content/site';

export const GET: APIRoute = () => {
  const sitemapUrl = new URL('/sitemap-index.xml', SITE_META.canonicalBase).toString();
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
