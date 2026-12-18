import { dayCard, day9YesterdayLine, dreamWordYesterday, firstWeekend, firstWeekendDate, missedCardAllowed, showsDream, showsFirstsNoDate, showsStory, showsWeek2, thoughtReoffer, weekendDays } from './home-cards';
import { DAY } from './time';

// Wednesday 7 January 2026, 20:00: Day 7 done.
const d7 = new Date(2026, 0, 7, 20).getTime();
const at = (day: number, h = 9) => new Date(2026, 0, 7 + day, h).getTime();

describe('Home cards after Day 7', () => {
  it('shows Day 8 and Day 9 from wake time until Got it', () => {
    const base = { wakeMin: 7 * 60, slippedSinceDay7: false, done: {} };
    expect(dayCard({ ...base, programDay: 8, now: at(1, 6) })).toBeNull();
    expect(dayCard({ ...base, programDay: 8, now: at(1, 8) })).toBe('day8');
    expect(dayCard({ ...base, programDay: 9, now: at(2, 8) })).toBe('day9');
    expect(dayCard({ ...base, programDay: 8, now: at(1, 8), done: { day8: 1 } })).toBeNull();
    expect(dayCard({ ...base, programDay: 10, now: at(3, 8) })).toBeNull();
  });
  it('hides both after a slip', () => {
    expect(dayCard({ programDay: 8, now: at(1, 8), wakeMin: 420, slippedSinceDay7: true, done: {} })).toBeNull();
  });
  it('shows the Day 9 yesterday line only after a No on Day 8', () => {
    expect(day9YesterdayLine([{ date: '2026-01-08', drank: false }], '2026-01-08')).toBe(true);
    expect(day9YesterdayLine([{ date: '2026-01-08', drank: true }], '2026-01-08')).toBe(false);
    expect(day9YesterdayLine([], '2026-01-08')).toBe(false);
  });
  it('picks weekend days', () => {
    expect(weekendDays('varies')).toEqual([5, 6]);
    expect(weekendDays([1, 2])).toEqual([5, 6]);
    expect(weekendDays([1, 6, 0])).toEqual([6, 0]);
  });
  it('finds the first weekend drinking day after Day 7', () => {
    // 7 Jan 2026 is a Wednesday: Friday 9 January.
    expect(new Date(firstWeekendDate(d7, 'varies')).getDate()).toBe(9);
    expect(new Date(firstWeekendDate(d7, [0])).getDate()).toBe(11);
  });
  it('shows the first weekend card two days before, and the morning-after screen', () => {
    const i = { day7DoneAt: d7, drinkDays: 'varies' as const, wakeMin: 420, done: {}, answered: false };
    expect(firstWeekend({ ...i, now: at(1) })?.kind).toBe('plan');
    expect(firstWeekend({ ...i, now: at(2) })?.kind).toBe('plan');
    expect(firstWeekend({ ...i, now: at(3, 8) })).toMatchObject({ kind: 'morning' });
    expect(firstWeekend({ ...i, now: at(3, 8), answered: true })).toBeNull();
    expect(firstWeekend({ ...i, now: at(1), done: { fw: 1 } })).toBeNull();
    expect(firstWeekend({ ...i, now: at(6) })).toBeNull();
  });
  it('shows W2 on Days 12 to 14 once', () => {
    expect(showsWeek2(12, {})).toBe(true);
    expect(showsWeek2(15, {})).toBe(false);
    expect(showsWeek2(13, { w2: 1 })).toBe(false);
  });
  it('shows W3 on Day 18 for 3 days or after a "dream" word', () => {
    expect(showsDream({ freeDays: 18, done: {}, dreamWordYesterday: false })).toBe(true);
    expect(showsDream({ freeDays: 21, done: {}, dreamWordYesterday: false })).toBe(false);
    expect(showsDream({ freeDays: 40, done: {}, dreamWordYesterday: true })).toBe(true);
    expect(showsDream({ freeDays: 19, done: { w3: 1 }, dreamWordYesterday: true })).toBe(false);
    expect(dreamWordYesterday([{ text: 'I had a dream last night', at: at(1) }], at(2))).toBe(true);
    expect(dreamWordYesterday([{ text: 'I had a dream', at: at(0) }], at(2))).toBe(false);
  });
  it('shows the firsts card on the first Monday of the month', () => {
    const monday = new Date(2026, 1, 2, 10).getTime();
    expect(showsFirstsNoDate({ now: monday, undated: 1, done: {} })).toBe(true);
    expect(showsFirstsNoDate({ now: monday + 7 * DAY, undated: 1, done: {} })).toBe(false);
    expect(showsFirstsNoDate({ now: monday, undated: 0, done: {} })).toBe(false);
    expect(showsFirstsNoDate({ now: monday, undated: 1, done: { 'firsts-2026-02': 1 } })).toBe(false);
  });
  it('shows the story card on Day 30 for 3 days', () => {
    expect(showsStory(30, {}, false)).toBe(true);
    expect(showsStory(33, {}, false)).toBe(false);
    expect(showsStory(31, {}, true)).toBe(false);
  });
  it('re-offers the thought check at 60 and 180 days', () => {
    expect(thoughtReoffer(60, {})).toBe(60);
    expect(thoughtReoffer(66, {})).toBe(60);
    expect(thoughtReoffer(67, {})).toBeNull();
    expect(thoughtReoffer(181, {})).toBe(180);
    expect(thoughtReoffer(61, { 'thought-60': 1 })).toBeNull();
  });
  it('shows the missed check-ins card at most once a week', () => {
    expect(missedCardAllowed({}, 10 * DAY)).toBe(true);
    expect(missedCardAllowed({ missed: 5 * DAY }, 10 * DAY)).toBe(false);
    expect(missedCardAllowed({ missed: 2 * DAY }, 10 * DAY)).toBe(true);
  });
});
