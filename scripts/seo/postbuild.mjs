#!/usr/bin/env node
/**
 * Post-build SEO step. Run after `ng build`:
 *
 *   node scripts/seo/postbuild.mjs
 *
 * - sitemap.xml: one <url> per prerendered route, so it can't drift from the app.
 * - 404.html: the app shell with no prerendered page inside it. Firebase serves it with a
 *   real 404 status for unknown URLs, and the router then renders the not-found page.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE_URL = 'https://damiatech.com';

export function buildSitemap(routes) {
  const urls = routes
    .slice()
    .sort()
    .map((route) => `  <url><loc>${SITE_URL}${route === '/' ? '' : route}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function buildNotFoundShell(indexHtml) {
  return indexHtml
    .replace(/<app-root[^>]*>[\s\S]*<\/app-root>/, '<app-root></app-root>')
    .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Damia Technologies</title>')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow">')
    .replace(/<link rel="canonical"[^>]*>\s*/, '');
}

function main() {
  const dist = join(root, 'dist', 'damia4');
  const browser = join(dist, 'browser');
  const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
  const paths = Object.keys(routes);

  writeFileSync(join(browser, 'sitemap.xml'), buildSitemap(paths));
  writeFileSync(join(browser, '404.html'), buildNotFoundShell(readFileSync(join(browser, 'index.html'), 'utf8')));
  console.log(`sitemap.xml: ${paths.length} URLs; 404.html written`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
