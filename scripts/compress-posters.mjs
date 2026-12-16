#!/usr/bin/env node
/**
 * Compresses video poster PNGs into small JPGs for bundling as thumbnails.
 * Needs ImageMagick (`convert`). Usage:
 *   node scripts/compress-posters.mjs /path/to/videos
 * Reads *_poster.png from that folder and writes assets/posters/*_poster.jpg (720 px wide).
 */
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { basename, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const from = process.argv[2];
if (!from) {
  console.error('Usage: node scripts/compress-posters.mjs <folder with *_poster.png>');
  process.exit(1);
}
for (const f of readdirSync(from).filter((n) => n.endsWith('_poster.png'))) {
  const out = join(root, 'assets/posters', basename(f, '.png') + '.jpg');
  execFileSync('convert', [join(from, f), '-resize', '720x>', '-strip', '-interlace', 'Plane', '-quality', '78', out]);
  console.log('wrote', out);
}
