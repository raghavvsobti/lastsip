import { cravingScripts, parseSegments } from '@/content/generated-modules';

import { stripSources } from './copy';
import { availableVersions, pickVersion, scriptSeconds } from './scripts';

describe('craving script rotation', () => {
  it('has 17 scripts: 5 for Script 1, 3 each for Scripts 2 to 5', () => {
    expect(cravingScripts).toHaveLength(17);
  });

  it('rotates A, B and C before day 30', () => {
    expect(availableVersions(cravingScripts, 1, 29).map((v) => v.version)).toEqual(['A', 'B', 'C']);
    expect([0, 1, 2, 3].map((c) => pickVersion(cravingScripts, 1, 10, c).version)).toEqual(['A', 'B', 'C', 'A']);
  });

  it('opens Version D at day 30 (played first that day) and Version E at day 90', () => {
    expect(pickVersion(cravingScripts, 1, 30, 0).version).toBe('D');
    expect(availableVersions(cravingScripts, 1, 31).map((v) => v.version)).toEqual(['A', 'B', 'C', 'D']);
    expect(pickVersion(cravingScripts, 1, 90, 0).version).toBe('E');
    expect(availableVersions(cravingScripts, 1, 90)).toHaveLength(5);
  });

  it('never unlocks D or E for other scripts', () => {
    expect(availableVersions(cravingScripts, 2, 400)).toHaveLength(3);
  });

  it('keeps personal data and source tags out of spoken lines', () => {
    for (const s of cravingScripts) {
      for (const line of s.lines) {
        for (const seg of line.segments) expect(stripSources(seg.text)).not.toMatch(/\[[^\]]+\]/);
      }
    }
  });

  it('parses pauses and screen lines', () => {
    expect(parseSegments('Breathe in slowly. (pause) And out. (pause 3s)')).toEqual([
      { text: 'Breathe in slowly.', pauseAfter: 2 },
      { text: 'And out.', pauseAfter: 3 },
    ]);
    const a = cravingScripts.find((s) => s.id === 'script1A')!;
    expect(a.lines.find((l) => l.screen.length)?.screen[0]).toBe('[reason 1] / [reason 2] / [reason 3]');
  });

  it('keeps every script between about 45 and 120 seconds', () => {
    for (const s of cravingScripts) {
      const secs = scriptSeconds(s.lines);
      expect(secs).toBeGreaterThan(45);
      expect(secs).toBeLessThan(120);
    }
  });
});
