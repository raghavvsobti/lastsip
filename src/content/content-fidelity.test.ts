/**
 * Guards the rule "every user-facing string comes from the approved copy exactly".
 * Walks every string exported by the content modules and checks that it appears,
 * character for character, in content/full_scripts_v2.md and content/exercises.md (bold markers removed).
 * Strings deliberately NOT from the approved copy live in ./app-strings.ts and are
 * listed in docs/CONTENT.md for copy review.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import * as content from './index';

const read = (f: string) => readFileSync(join(__dirname, '../../content', f), 'utf8').replace(/\*\*/g, '');
// The main copy, plus the daily exercises file (both approved).
const md = `${read('full_scripts_v2.md')}\n${read('exercises.md')}`;

/** Keys that hold identifiers or file names, not copy. */
const META_KEYS = new Set(['id', 'key', 'file', 'poster', 'icon', 'kind', 'type', 'route', 'tag', 'tags', 'unlockDay', 'days', 'url']);

function collect(value: unknown, path: string, out: { path: string; text: string }[]) {
  if (typeof value === 'string') {
    out.push({ path, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => collect(v, `${path}[${i}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (META_KEYS.has(k)) continue;
      collect(v, `${path}.${k}`, out);
    }
  }
}

describe('content fidelity', () => {
  const strings: { path: string; text: string }[] = [];
  collect(content, 'content', strings);

  it('exports a substantial amount of copy', () => {
    expect(strings.length).toBeGreaterThan(300);
  });

  it.each(strings.map((s) => [s.path, s.text]))('%s is word for word from the approved copy', (_path, text) => {
    expect(md.includes(text)).toBe(true);
  });
});
