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

const text = (value) => (value == null ? '' : String(value).trim());

/** Accepts both the endpoint's aliases and the raw table column names. */
function normalize(row) {
  return {
    partNumber: text(row.partNumber ?? row.product_code),
    title: text(row.title),
    assignedCategory: text(row.assignedCategory ?? row.category),
    manufacturer: text(row.manufacturer),
  };
}

const isAllCaps = (name) => name === name.toUpperCase();
const titleCase = (name) => name.toLowerCase().replace(/(^|[\s/-])([a-z])/g, (_, gap, ch) => gap + ch.toUpperCase());

/** "SonicWALL", "SONICWALL" and "SonicWall" become one name: the most common non-shouting spelling. */
function manufacturerNames(rows) {
  const variants = new Map();
  for (const row of rows) {
    const name = text(row.manufacturer);
    if (!name) continue;
    const spellings = variants.get(name.toLowerCase()) ?? new Map();
    spellings.set(name, (spellings.get(name) ?? 0) + 1);
    variants.set(name.toLowerCase(), spellings);
  }
  const canonical = new Map();
  for (const [key, spellings] of variants) {
    const ranked = [...spellings].sort((a, b) => b[1] - a[1]).map(([name]) => name);
    canonical.set(key, ranked.find((name) => !isAllCaps(name)) ?? titleCase(ranked[0]));
  }
  return canonical;
}

/** Vendors with the most products in a section lead it, so the first screen shows mainstream gear. */
function sortSection(items) {
  const depth = new Map();
  for (const item of items) depth.set(item.manufacturer, (depth.get(item.manufacturer) ?? 0) + 1);
  return items.sort((a, b) =>
    depth.get(b.manufacturer) - depth.get(a.manufacturer) || a.manufacturer.localeCompare(b.manufacturer) || a.title.localeCompare(b.title));
}

export function buildCatalog(rows) {
  const seen = new Set();
  const bySection = new Map(SECTIONS.map((s) => [s.id, []]));
  const names = manufacturerNames(rows);
  for (const raw of rows) {
    const product = normalize(raw);
    if (!product.partNumber || !product.title || seen.has(product.partNumber)) continue;
    seen.add(product.partNumber);
    const section = classify(product);
    if (!section) continue;
    const { assignedCategory, ...publicFields } = product;
    bySection.get(section).push({ ...publicFields, manufacturer: names.get(product.manufacturer.toLowerCase()) ?? '' });
  }
  return SECTIONS.map((section) => ({ ...section, items: sortSection(bySection.get(section.id)) }))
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
