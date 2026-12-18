/**
 * Guards the rule "every user-facing string comes from the approved copy exactly".
 * Walks every string exported by the content modules and checks that it appears,
 * character for character, in content/full_scripts_v3.md and content/exercises_v2.md (bold markers removed).
 * Strings deliberately NOT from the approved copy live in ./app-strings.ts and are
 * listed in docs/CONTENT.md for copy review.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import * as content from './index';

const read = (f: string) => readFileSync(join(__dirname, '../../content', f), 'utf8').replace(/\*\*/g, '');
// The main copy, plus the daily exercises file (both approved).
const md = `${read('full_scripts_v3.md')}\n${read('exercises_v2.md')}\n${read('exercises_integration_v2.md')}`;

/** Keys that hold identifiers or file names, not copy. */
const META_KEYS = new Set(['id', 'key', 'file', 'poster', 'icon', 'kind', 'type', 'route', 'tag', 'tags', 'unlockDay', 'days', 'url']);

function collect(value: unknown, path: string, out: { path: string; text: string }[]) {
  if (typeof value === 'string') {
    out.push({ path, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => collect(v, `${path}[${i}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (META_KEYS.has(k) && path !== 'content') continue;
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

  it('covers the daily and ongoing exercises from content/exercises_v2.md', () => {
    const fromExercises = strings.filter((s) => s.path.startsWith('content.exercises.'));
    expect(fromExercises.length).toBeGreaterThan(600);
    for (const key of ['readiness', 'triggerMap', 'waitTimer', 'beliefTest', 'bodyCheck', 'supportCircle', 'home', 'plans', 'evening', 'day7Words', 'plan24', 'tasks', 'taskCheck', 'urgeSurf', 'sleepReset', 'thoughtCheck', 'goodThings', 'eventPlanner', 'decisionChain', 'problemSolver', 'lookBack', 'doctorCard', 'pregnancyLines']) {
      expect(fromExercises.some((s) => s.path.startsWith(`content.exercises.${key}.`))).toBe(true);
    }
  });

  it.each(strings.map((s) => [s.path, s.text]))('%s is word for word from the approved copy', (_path, text) => {
    expect(md.includes(text)).toBe(true);
  });
});
