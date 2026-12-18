import { backToDaily, checkInOptions, frequencyOptionWord, defaultFrequency, frequencyNow, frequencyScreen, pausedFrequency, plannedToday, threeCheckInDays, twoHardInARow, twoMissedInARow, weeklyCheckInDay } from './checkin-plan';
import { DAY } from './time';

const now = new Date(2026, 0, 15, 12).getTime();

describe('check-in frequency', () => {
  it('is daily to Day 30, 3 a week to Day 90, weekly after', () => {
    expect(defaultFrequency(8)).toBe('daily');
    expect(defaultFrequency(30)).toBe('daily');
    expect(defaultFrequency(31)).toBe('three');
    expect(defaultFrequency(90)).toBe('three');
    expect(defaultFrequency(91)).toBe('weekly');
  });
  it('picks Wednesday, Friday, Saturday with no drinking days', () => {
    expect(threeCheckInDays(undefined)).toEqual([3, 5, 6]);
    expect(threeCheckInDays('varies')).toEqual([3, 5, 6]);
  });
  it('picks the evenings of the top drinking days plus a midweek day', () => {
    expect(threeCheckInDays([1, 5, 6])).toEqual([3, 5, 6]);
    expect(threeCheckInDays([0, 3])).toEqual([0, 2, 3]);
  });
  it('weekly day is the top drinking day, else Saturday', () => {
    expect(weeklyCheckInDay([1, 5])).toBe(5);
    expect(weeklyCheckInDay(undefined)).toBe(6);
  });
  it('goes back to daily for 14 days after a slip', () => {
    const slip = now - 3 * DAY;
    expect(backToDaily({ slipLastAt: slip, now })).toBe(true);
    expect(backToDaily({ slipLastAt: now - 15 * DAY, now })).toBe(false);
    expect(frequencyNow({ programDay: 60, slipLastAt: slip, now })).toBe('daily');
    expect(frequencyNow({ programDay: 60, chosen: 'weekly', now })).toBe('weekly');
    expect(pausedFrequency({ programDay: 60, slipLastAt: slip, chosen: 'three', now })).toBe('three');
    expect(pausedFrequency({ programDay: 20, slipLastAt: slip, now })).toBeNull();
  });
  it('goes back to daily after two hard answers', () => {
    expect(twoHardInARow([{ mood: 'ok', cravings: 'none' }, { mood: 'hard', cravings: 'none' }, { mood: 'ok', cravings: 'strong' }])).toBe(true);
    expect(twoHardInARow([{ mood: 'hard', cravings: 'none' }, { mood: 'ok', cravings: 'none' }])).toBe(false);
    expect(frequencyNow({ programDay: 60, dailyUntil: now + DAY, now })).toBe('daily');
  });
  it('plans check-ins on the chosen days', () => {
    const i = { programDay: 40, drinkDays: undefined, now } as const;
    expect(plannedToday(i, 3)).toBe(true);
    expect(plannedToday(i, 1)).toBe(false);
    expect(plannedToday({ ...i, programDay: 100 }, 6)).toBe(true);
    expect(plannedToday({ ...i, programDay: 100 }, 5)).toBe(false);
  });
  it('shows each frequency screen once', () => {
    expect(frequencyScreen({ programDay: 31 })).toBe('d31');
    expect(frequencyScreen({ programDay: 31, stage: 'd31' })).toBeNull();
    expect(frequencyScreen({ programDay: 95, stage: 'd31' })).toBe('d91');
    expect(frequencyScreen({ programDay: 95, stage: 'd91' })).toBeNull();
    expect(frequencyScreen({ programDay: 20 })).toBeNull();
  });
  it('spots two missed planned check-ins', () => {
    expect(twoMissedInARow(['2026-01-14', '2026-01-12'], new Set())).toBe(true);
    expect(twoMissedInARow(['2026-01-14', '2026-01-12'], new Set(['2026-01-12']))).toBe(false);
    expect(twoMissedInARow(['2026-01-14'], new Set())).toBe(false);
  });
});

describe('frequencyOptionWord', () => {
  it('takes the option text in lower case', () => {
    expect(frequencyOptionWord('three', ['3 times a week', 'Every day'])).toBe('3 times a week');
    expect(frequencyOptionWord('weekly', ['Once a week', 'Every day'])).toBe('once a week');
  });
});

describe('checkInOptions', () => {
  const value = '3 times a week / Every day / Once a week (from Day 91) / Once a month (from Day 366)';
  it('hides options before their day', () => {
    expect(checkInOptions(value, 50).map((o) => o.freq)).toEqual(['three', 'daily']);
    expect(checkInOptions(value, 91).map((o) => o.freq)).toEqual(['three', 'daily', 'weekly']);
    expect(checkInOptions(value, 400).map((o) => o.label).pop()).toBe('Once a month');
  });
});
