import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { href, langs } from '../i18n';

// Plan du site : accueil, mentions légales et pages de chaque application, en FR et EN.
export const GET: APIRoute = async ({ site }) => {
  const apps = await getCollection('apps');
  const paths = ['', 'legal', ...apps.flatMap(({ id, data }) => [
    `apps/${id}`, `apps/${id}/support`, `apps/${id}/privacy`, ...(data.accounts ? [`apps/${id}/delete-account`] : []),
  ])];
  const url = (l: (typeof langs)[number], p: string) => new URL(href(l, p), site).href;
  const body = paths.flatMap((p) => langs.map((l) => `  <url>
    <loc>${url(l, p)}</loc>
${langs.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}-CA" href="${url(a, p)}"/>`).join('\n')}
  </url>`)).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
