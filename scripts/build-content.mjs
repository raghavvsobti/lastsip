#!/usr/bin/env node
/**
 * Parses content/full_scripts_v2.md (the approved, word-for-word copy) into
 * src/content/generated/scripts.json. Only structural parsing happens here:
 * headings, tables, "**Label:** value" fields, bullets and paragraphs.
 * No text is rewritten. Run: node scripts/build-content.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(resolve(root, 'content/full_scripts_v2.md'), 'utf8');
const lines = src.split(/\r?\n/);

const sections = {};
const order = [];
let path = [];
let current = null;

function newSection(level, title) {
  path = path.slice(0, level - 1);
  path[level - 1] = title;
  const key = path.filter(Boolean).join(' > ');
  current = { key, title, level, fields: [], bullets: [], paragraphs: [], tables: [] };
  sections[key] = current;
  order.push(key);
}

const cells = (row) =>
  row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const h = /^(#{1,3}) (.+)$/.exec(line);
  if (h) {
    newSection(h[1].length, h[2].trim());
    continue;
  }
  if (!current || !line.trim()) continue;

  if (line.startsWith('|')) {
    const header = cells(line);
    const rows = [];
    i += 2; // skip header separator
    while (i < lines.length && lines[i].startsWith('|')) {
      const c = cells(lines[i]);
      rows.push(Object.fromEntries(header.map((k, idx) => [k, c[idx] ?? ''])));
      i++;
    }
    i--;
    current.tables.push({ header, rows });
    continue;
  }
  const field = /^\*\*(.+?):\*\*\s?(.*)$/.exec(line);
  if (field) {
    current.fields.push({ label: field[1], value: field[2] });
    continue;
  }
  const bullet = /^(\s*)(?:-|\d+\.)\s+(.*)$/.exec(line);
  if (bullet) {
    current.bullets.push({ indent: bullet[1].length, text: bullet[2] });
    continue;
  }
  current.paragraphs.push(line.trim());
}

const out = { source: 'content/full_scripts_v2.md', order, sections };
const outPath = resolve(root, 'src/content/generated/scripts.json');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(out, null, 1) + '\n');
console.log(`Wrote ${order.length} sections to ${outPath}`);
