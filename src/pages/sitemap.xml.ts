import type { APIRoute } from 'astro';
import { getPublishedNotes, NOTES_CACHE_CONTROL } from '../utils/notes';

const pages = ['/', '/services', '/about', '/contact', '/notes'];

// Lists the main pages and every published Note. Notes appear here at the
// same moment they go live, because this uses the same publish rule.
export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://douglasmgalloway.com')).origin;
  const notes = await getPublishedNotes();
  const urls = [
    ...pages.map((p) => ({ loc: base + p, lastmod: '' })),
    ...notes.map((n) => ({ loc: `${base}/notes/${n.slug}`, lastmod: n.data.date.toISOString().split('T')[0] })),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': NOTES_CACHE_CONTROL },
  });
};
