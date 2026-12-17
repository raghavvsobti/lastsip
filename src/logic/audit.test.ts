import { auditBand, auditScore, isAdult, isNonDrinker, safetyRoute, showsPregnancyMedicineLine } from './audit';

const NO = [false, false, false, false, false, false, false, false, false];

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

describe('safety routing (0.4a vs 0.4b)', () => {
  it('routes to 0.4a when all 9 answers are No, score <= 7 and not "10 or more"', () => {
    expect(safetyRoute([3, 3, 1], NO)).toBe('safe'); // score 7
  });

  it('routes to 0.4b for a score of 8 or more', () => {
    expect(safetyRoute([4, 3, 1], NO)).toBe('doctor'); // score 8
  });

  it('routes to 0.4b for "10 or more" drinks even with a low score', () => {
    expect(safetyRoute([1, 4, 0], NO)).toBe('doctor'); // score 5
  });

  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8])('routes to 0.4b when safety question %i is Yes', (i) => {
    const safety = [...NO];
    safety[i] = true;
    expect(safetyRoute([1, 0, 0], safety)).toBe('doctor');
  });

  it('requires exactly 9 safety answers', () => {
    expect(() => safetyRoute([1, 0, 0], [false])).toThrow(RangeError);
  });

  it('shows the pregnancy / medicine line only when question 8 is Yes', () => {
    const q7 = [...NO];
    q7[7] = true;
    expect(showsPregnancyMedicineLine(q7)).toBe(true);
    expect(showsPregnancyMedicineLine(NO)).toBe(false);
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
});
