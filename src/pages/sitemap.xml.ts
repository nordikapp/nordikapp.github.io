import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { absUrl, langs } from '../i18n';
import { lastmod } from '../lastmod';
import { videoGroups } from '../videos';

// Plan du site, en FR et EN, avec la date de dernière modification de chaque page.
// Les pages « suppression de compte » restent accessibles mais hors index (noindex) : absentes d'ici.
export const GET: APIRoute = async ({ site }) => {
  const apps = await getCollection('apps');
  const guides = (await getCollection('guides')).filter((g) => g.id.startsWith('fr/'));
  const page = (path: string, files: string[]) => ({ path, mod: lastmod(files) });
  const pages = [
    page('', ['src/pages/[...lang]/index.astro', 'src/content/apps']),
    page('about', ['src/pages/[...lang]/about.astro', 'src/content/apps']),
    page('legal', ['src/pages/[...lang]/legal.astro', 'src/layouts/Doc.astro']),
    ...apps.flatMap(({ id }) => {
      const md = `src/content/apps/${id}.md`;
      const dir = 'src/pages/[...lang]/apps/[slug]';
      return [
        page(`apps/${id}`, [md, `${dir}/index.astro`, 'src/components']),
        page(`apps/${id}/support`, [md, `${dir}/support.astro`, 'src/layouts/Doc.astro']),
        ...(videoGroups[id] ? [page(`apps/${id}/help`, ['src/videos.ts', `${dir}/help.astro`, `public/apps/${id}/videos`])] : []),
        page(`apps/${id}/privacy`, [md, `${dir}/privacy.astro`, 'src/layouts/Doc.astro']),
      ];
    }),
    ...guides.map(({ data }) => page(`apps/${data.app}/${data.page}`, [
      `src/content/guides/fr/${data.page}.md`, `src/content/guides/en/${data.page}.md`,
      `src/content/apps/${data.app}.md`, 'src/pages/[...lang]/apps/[slug]/[guide].astro',
    ])),
  ];
  const url = (l: (typeof langs)[number], p: string) => absUrl(l, p, site);
  const body = pages.flatMap(({ path, mod }) => langs.map((l) => `  <url>
    <loc>${url(l, path)}</loc>
    <lastmod>${mod}</lastmod>
${langs.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}-CA" href="${url(a, path)}"/>`).join('\n')}
  </url>`)).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
