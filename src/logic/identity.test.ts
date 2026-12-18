import { days } from '@/content';

import { compareWithYesterday, identityBand, lastRating, practiceSentence, recordRating } from './identity';

const e = (day: number, rating: number | null) => ({ day, rating, at: day });

describe('Try the words', () => {
  it('picks the reply band: 0 to 3, 4 to 6, 7 to 10', () => {
    expect([0, 3, 4, 6, 7, 10].map(identityBand)).toEqual(['low', 'low', 'mid', 'mid', 'high', 'high']);
  });

  it('finds the day before, and nothing when it was skipped', () => {
    expect(lastRating([e(3, 4)], 4)).toBe(4);
    expect(lastRating([e(3, null)], 4)).toBeNull();
    expect(lastRating([], 4)).toBeNull();
    expect(lastRating([e(3, 4)], 5)).toBeNull();
  });

  it('compares with yesterday from Day 4 only', () => {
    expect(compareWithYesterday(3, 5, 2)).toBeNull();
    expect(compareWithYesterday(4, 5, 2)).toBe('up');
    expect(compareWithYesterday(4, 2, 2)).toBe('same');
    expect(compareWithYesterday(5, 1, 2)).toBe('down');
    expect(compareWithYesterday(5, 1, null)).toBeNull();
  });

  it('keeps one entry per day', () => {
    const list = recordRating(recordRating([], 4, 3, 1), 3, null, 2);
    expect(recordRating(list, 4, 6, 3)).toEqual([{ day: 3, rating: null, at: 2 }, { day: 4, rating: 6, at: 3 }]);
  });

  it('writes the practice sentence for the 7.4 reply, and hides it', () => {
    const t = days.tryWords.practice;
    expect(practiceSentence(t, [e(3, 2), e(4, 4), e(5, 5), e(6, 7)])).toBe('Your practice: Day 3, 2 out of 10. Day 6, 7 out of 10.');
    expect(practiceSentence(t, [e(3, null), e(4, 4), e(6, 4)])).toBe('Your practice: Day 4, 4 out of 10. Day 6, 4 out of 10.');
    expect(practiceSentence(t, [e(3, 2), e(4, null), e(5, null), e(6, null)])).toBe('');
    expect(practiceSentence(t, [e(3, 8), e(6, 5)])).toBe('');
    expect(practiceSentence(t, [])).toBe('');
  });
});
