import { app } from '@/content';

import { DAYS, dayMinutes, resumeIndex } from './steps';

describe('lesson steps', () => {
  it('has a Today card for every day', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6, 7] as const) {
      expect(app.dayCards.find((c) => c.day === d)).toBeDefined();
      expect(DAYS[d].length).toBeGreaterThan(2);
    }
  });

  it('keeps Days 1 to 7 within the 20 to 30 minute promise (plus video time)', () => {
    for (const d of [1, 2, 3, 4, 5, 6, 7] as const) {
      expect(dayMinutes(d)).toBeLessThanOrEqual(30);
    }
  });

  it('ends every day with its completion screen (Day 7 with the safety and tonight cards after it)', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6] as const) expect(DAYS[d][DAYS[d].length - 1].kind).toBe('complete');
    expect(DAYS[7].map((s) => s.kind).slice(-3)).toEqual(['celebration', 'staySafe', 'tonight']);
  });
});

describe('lesson resume', () => {
  it.each([-1, 2.5, Number.NaN, Infinity, DAYS[7].length])('starts at the safety check for an invalid index (%s)', (index) => {
    expect(resumeIndex(7, index)).toBe(0);
  });

  it('keeps a valid step', () => {
    expect(resumeIndex(7, 4)).toBe(4);
  });
});
