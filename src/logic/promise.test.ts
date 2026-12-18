import { fill } from './copy';
import { canRepeatThirty, day30DateOf, defaultPromiseLines, resolvePromise, showsYourThirtyDays } from './promise';

const text = [
  'I am a non-drinker from today.',
  'I stop for [reason 1].',
  'When the pull comes at [usual drinking time], I will [my plan].',
  'If I slip, I will pour the rest away, tell [support name] the same day, and start again straight away.',
  'I choose my health, my people and my future.',
];
const fb = { reasonLine: 'I stop for my health and my people.', plan: 'make a hot drink and watch a show', support: 'my coach' };

describe('7.4 promise lines', () => {
  it('pre-fills from the answers, with the fallbacks', () => {
    const l = defaultPromiseLines(text, fb, { reason: 'my kids', time: '19:00', plan: 'walk', support: 'Maya' }, fill);
    expect(l[1]).toBe('I stop for my kids.');
    expect(l[2]).toBe('When the pull comes at 19:00, I will walk.');
    expect(l[3]).toContain('tell Maya the same day');
    const f = defaultPromiseLines(text, fb, {}, fill);
    expect(f[1]).toBe(fb.reasonLine);
    expect(f[2]).toContain('make a hot drink and watch a show');
    expect(f[3]).toContain('tell my coach');
  });

  it('puts the default slip line back when it is emptied', () => {
    const d = defaultPromiseLines(text, fb, {}, fill);
    const r = resolvePromise(['x', '', '', '   ', ''], d);
    expect(r.slipRestored).toBe(true);
    expect(r.lines[3]).toBe(d[3]);
    expect(r.lines[0]).toBe('x');
    expect(r.lines[1]).toBe('');
  });

  it('keeps the promise valid when the first line is deleted', () => {
    const d = defaultPromiseLines(text, fb, {}, fill);
    const r = resolvePromise(['', d[1], d[2], 'My own slip plan', d[4]], d);
    expect(r.lines[0]).toBe(text[0]);
    expect(r.slipRestored).toBe(false);
    expect(r.lines[3]).toBe('My own slip plan');
  });

  it('cuts each line to 120 characters', () => {
    const d = defaultPromiseLines(text, fb, {}, fill);
    expect(resolvePromise(['a'.repeat(200), d[1], d[2], d[3], d[4]], d).lines[0]).toHaveLength(120);
  });
});

describe('7.4a 30 days', () => {
  it('sets Day 30 date 30 days after signing', () => {
    expect(day30DateOf(new Date(2026, 11, 20, 21, 0).getTime())).toBe('2027-01-19');
  });
  it('shows "Your 30 days" only on Day 30 for 30-day promisers with the flag on', () => {
    expect(showsYourThirtyDays(true, { length: '30' }, 30)).toBe(true);
    expect(showsYourThirtyDays(false, { length: '30' }, 30)).toBe(false);
    expect(showsYourThirtyDays(true, { length: 'forever' }, 30)).toBe(false);
    expect(showsYourThirtyDays(true, { length: '30' }, 90)).toBe(false);
    expect(showsYourThirtyDays(true, undefined, 30)).toBe(false);
  });
  it('allows two repeats at most', () => {
    expect(canRepeatThirty(undefined)).toBe(true);
    expect(canRepeatThirty(1)).toBe(true);
    expect(canRepeatThirty(2)).toBe(false);
  });
});
