import { cardDay, m9EventSoon, monthlyInTools, monthlyOnHome, newlyDue } from './monthly';
import { DAY } from './time';

const now = new Date(2027, 3, 10, 9).getTime();
const base = { now, shown: {}, today: '2027-04-10', datingTips: true } as const;

describe('monthly cards', () => {
  it('shows M4 on Day 91 and nothing before', () => {
    expect(newlyDue({ ...base, freeDays: 90 })).toBeNull();
    expect(newlyDue({ ...base, freeDays: 91 })).toBe('m4');
    expect(newlyDue({ ...base, freeDays: 95 })).toBe('m4');
  });
  it('shows only the current month card for a late opener', () => {
    expect(newlyDue({ ...base, freeDays: 190 })).toBe('m7');
  });
  it('keeps a card on Home for 7 days, then only in Tools', () => {
    const shown = { m4: now - 3 * DAY };
    expect(monthlyOnHome({ ...base, freeDays: 94, shown })).toEqual(['m4']);
    expect(monthlyOnHome({ ...base, freeDays: 100, shown: { m4: now - 8 * DAY } })).toEqual([]);
    expect(monthlyInTools({ m4: 1, m6: 2 })).toEqual(['m4', 'm6']);
  });
  it('never shows two cards in one month', () => {
    expect(newlyDue({ ...base, freeDays: 125, shown: { m4: now - 25 * DAY } })).toBeNull();
  });
  it('skips M5 and moves M6 up a month when dating tips are off', () => {
    expect(cardDay('m6', false)).toBe(121);
    expect(newlyDue({ ...base, freeDays: 122, datingTips: false })).toBe('m6');
  });
  it('shows M9 early before a holiday or work trip', () => {
    const events = [{ type: 'Holiday', date: '2027-04-15' }];
    expect(m9EventSoon(events, '2027-04-10')).toBe(true);
    expect(m9EventSoon([{ type: 'Party', date: '2027-04-15' }], '2027-04-10')).toBe(false);
    expect(newlyDue({ ...base, freeDays: 100, events })).toBe('m9');
  });
});
