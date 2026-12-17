#!/usr/bin/env node
/**
 * Turns the weekly n8n export into static JSON the marketplace loads.
 *
 *   node scripts/catalog/build-catalog.mjs [input.json]
 *
 * Input: data/catalog-export.json by default. Either a bare array of rows or the
 * unified-catalog response ({ data: [...] }). Output: public/data/catalog/.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SECTIONS, classify } from './classify.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PAGE_SIZE = 250;
const MAX_DESCRIPTION = 240;
const GENERIC_IMAGE = /logo|placeholder/i;

const text = (value) => (value == null ? '' : String(value).trim());

/** Accepts both the endpoint's aliases and the raw table column names. */
function normalize(row) {
  return {
    partNumber: text(row.partNumber ?? row.product_code),
    sku: text(row.synnexSku ?? row.sku),
    upc: text(row.upc),
    title: text(row.title),
    description: text(row.description).slice(0, MAX_DESCRIPTION),
    assignedCategory: text(row.assignedCategory ?? row.category),
    manufacturer: text(row.manufacturer),
    imageUrl: text(row.imageUrl ?? row.image_url),
  };
}

/** Real product photos first, then logo/placeholder tiles, each alphabetical. */
function byDisplayOrder(a, b) {
  const rank = (p) => (p.imageUrl && !GENERIC_IMAGE.test(p.imageUrl) ? 0 : 1);
  return rank(a) - rank(b) || a.title.localeCompare(b.title);
}

export function buildCatalog(rows) {
  const seen = new Set();
  const bySection = new Map(SECTIONS.map((s) => [s.id, []]));
  for (const raw of rows) {
    const product = normalize(raw);
    if (!product.partNumber || !product.title || seen.has(product.partNumber)) continue;
    seen.add(product.partNumber);
    const { assignedCategory, ...publicFields } = product;
    const section = classify(product);
    if (section) bySection.get(section).push(publicFields);
  }
  return SECTIONS.map((section) => ({ ...section, items: bySection.get(section.id).sort(byDisplayOrder) }))
    .filter((section) => section.items.length > 0);
}

function readRows(path) {
  const parsed = JSON.parse(readFileSync(path, 'utf8'));
  const rows = Array.isArray(parsed) ? parsed : parsed.data;
  if (!Array.isArray(rows)) throw new Error(`${path}: expected an array or { data: [...] }`);
  return rows;
}

function writeCatalog(sections, outDir) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const index = sections.map(({ items, ...meta }) => {
    const pages = Math.ceil(items.length / PAGE_SIZE);
    for (let page = 1; page <= pages; page++) {
      const slice = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
      writeFileSync(join(outDir, `${meta.id}-${page}.json`), JSON.stringify(slice));
    }
    return { ...meta, count: items.length, pages };
  });
  const total = index.reduce((sum, s) => sum + s.count, 0);
  writeFileSync(join(outDir, 'index.json'), JSON.stringify({ generatedAt: new Date().toISOString(), total, pageSize: PAGE_SIZE, sections: index }, null, 2));
  return { total, index };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const input = resolve(process.argv[2] ?? join(root, 'data', 'catalog-export.json'));
  if (!existsSync(input)) {
    console.error(`No export found at ${input}\nExport unified_products from Postgres first (see scripts/catalog/export-catalog.sql).`);
    process.exit(1);
  }
  const { total, index } = writeCatalog(buildCatalog(readRows(input)), join(root, 'public', 'data', 'catalog'));
  console.log(`${total} products from ${input}`);
  for (const s of index) console.log(`  ${s.label.padEnd(26)} ${String(s.count).padStart(6)}  (${s.pages} file${s.pages > 1 ? 's' : ''})`);
}
