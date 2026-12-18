import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildNotFoundShell, buildSitemap } from './postbuild.mjs';

test('sitemap lists each route once, with the home page at the bare domain', () => {
  const xml = buildSitemap(['/about', '/', '/e-rate']);
  assert.match(xml, /<loc>https:\/\/damiatech\.com<\/loc>/);
  assert.match(xml, /<loc>https:\/\/damiatech\.com\/e-rate<\/loc>/);
  assert.equal(xml.match(/<url>/g).length, 3);
});

test('404 shell drops the prerendered page, canonical and index directive', () => {
  const html = '<title>Home</title><meta name="robots" content="index, follow"><link rel="canonical" href="https://damiatech.com">'
    + '<app-root ng-version="20" ngh="3"><h1>Home page</h1></app-root>';
  const shell = buildNotFoundShell(html);
  assert.ok(!shell.includes('Home page'));
  assert.ok(!shell.includes('canonical'));
  assert.ok(shell.includes('noindex'));
  assert.ok(shell.includes('<app-root></app-root>'));
});
