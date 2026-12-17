import { dayCards } from '@/content/app';
import { initialState } from './state';
import { dayLine } from './derived';

describe('dayLine', () => {
  const card7 = dayCards.find((c) => c.day === 7)!;
  const base = { ...initialState(), consentAt: 1, audit: { answers: [1, 1, 0] as const, score: 2 }, safety: Array(9).fill(false) };
  it('never shows the writer note', () => {
    for (const c of dayCards) expect(c.line).not.toMatch(/\(On a redo/);
  });
  it('uses the normal line by default', () => {
    expect(dayLine(card7, base)).toBe('Your last drink, and your first day free.');
  });
  it('uses the fresh start line on a redo or with a pregnancy flag', () => {
    expect(dayLine(card7, { ...base, slipRedo: true })).toBe('Your fresh start.');
    const preg = [...base.safety]; preg[6] = true;
    expect(dayLine(card7, { ...base, safety: preg })).toBe('Your fresh start.');
  });
});
