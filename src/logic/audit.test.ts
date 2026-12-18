import { auditBand, auditScore, isAdult, isNonDrinker } from './audit';

describe('AUDIT-C scoring', () => {
  it('sums option indexes 0-4', () => {
    expect(auditScore([0, 0, 0])).toBe(0);
    expect(auditScore([4, 4, 4])).toBe(12);
    expect(auditScore([2, 1, 0])).toBe(3);
  });

  it('rejects out-of-range answers', () => {
    expect(() => auditScore([5, 0, 0])).toThrow(RangeError);
    expect(() => auditScore([-1, 0, 0])).toThrow(RangeError);
  });

  it.each([
    [0, 'low'],
    [2, 'low'],
    [3, 'medium'],
    [7, 'medium'],
    [8, 'high'],
    [12, 'high'],
  ])('score %i is band %s', (score, band) => {
    expect(auditBand(score)).toBe(band);
  });

  it('flags "Never" on question 1', () => {
    expect(isNonDrinker(0)).toBe(true);
    expect(isNonDrinker(1)).toBe(false);
  });
});

describe('age check (0.0a)', () => {
  const now = new Date(2026, 11, 16);
  it('accepts someone who turned 18 today', () => {
    expect(isAdult({ day: 16, month: 12, year: 2008 }, now)).toBe(true);
  });
  it('stops someone who turns 18 tomorrow', () => {
    expect(isAdult({ day: 17, month: 12, year: 2008 }, now)).toBe(false);
  });
  it('rejects impossible dates', () => {
    expect(() => isAdult({ day: 31, month: 2, year: 1990 }, now)).toThrow(RangeError);
    expect(() => isAdult({ day: 1, month: 1, year: 2030 }, now)).toThrow(RangeError);
  });
});describe('age check (0.0a)', () => {
  const now = new Date(2026, 11, 16);
  it('accepts someone who turned 18 today', () => {
    expect(isAdult({ day: 16, month: 12, year: 2008 }, now)).toBe(true);
  });
  it('stops someone who turns 18 tomorrow', () => {
    expect(isAdult({ day: 17, month: 12, year: 2008 }, now)).toBe(false);
  });
  it('rejects impossible dates', () => {
    expect(() => isAdult({ day: 31, month: 2, year: 1990 }, now)).toThrow(RangeError);
    expect(() => isAdult({ day: 1, month: 1, year: 2030 }, now)).toThrow(RangeError);
  });
});
