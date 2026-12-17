import { checkInOutcome, showsUnwellLink, threeBadNights, type CheckInRecord } from './checkin';
import { fill, reasonsStrip, sourcesOf, stripPauses, stripSources } from './copy';
import {
  daysPerYear,
  drinksNotTaken,
  exampleTotal,
  goalState,
  hoursPerYear,
  moneyInTenYears,
  moneyPerYear,
  moneySaved,
} from './money';
import { applySlip, bestStreak, daysFree, hoursFree, totalFreeDays } from './streak';
import { earnedBadges, groupWins, nextWin, pendingMilestones, winState } from './timeline';
import { DAY, HOUR } from './time';

const T0 = Date.UTC(2026, 11, 1, 20, 0);

describe('money maths', () => {
  it('money per year = drinks per week x cost x 52.14', () => {
    expect(moneyPerYear(21, 10)).toBeCloseTo(10949.4, 5);
    expect(moneyInTenYears(21, 10)).toBeCloseTo(109494, 5);
  });

  it('hours per year = drinks x 52 x 0.5 + hangover mornings x 12 x 4', () => {
    expect(hoursPerYear(21, undefined)).toBe(546);
    expect(hoursPerYear(21, 0)).toBe(546);
    expect(hoursPerYear(21, 2)).toBe(546 + 6 * 48);
    expect(hoursPerYear(10, 4)).toBe(260 + 20 * 48);
    expect(daysPerYear(546)).toBe(23);
  });

  it('example total = price x 3 x 365', () => {
    expect(exampleTotal(25)).toBe(27375);
  });

  it('drinks not taken = drinks per week / 7 x days free, rounded down', () => {
    expect(drinksNotTaken(21, 12)).toBe(36);
    expect(drinksNotTaken(10, 1)).toBe(1);
    expect(drinksNotTaken(10, 0)).toBe(0);
    expect(moneySaved(21, 30, 12)).toBe(1080);
  });

  it('goal bar states', () => {
    expect(goalState(undefined, 100)).toEqual({ kind: 'none' });
    expect(goalState({ text: 'A trip' }, 100)).toEqual({ kind: 'noPrice' });
    expect(goalState({ text: 'A trip', price: 6000 }, 1080)).toEqual({ kind: 'progress', percent: 18 });
    expect(goalState({ text: 'A trip', price: 1000 }, 1080)).toEqual({ kind: 'reached' });
  });
});

describe('counters and slips', () => {
  it('counts whole days and hours since the promise', () => {
    const s = { freeSince: T0, bankedFreeDays: 0, bestStreakDays: 0 };
    expect(daysFree(s, T0 + DAY - 1)).toBe(0);
    expect(daysFree(s, T0 + 3 * DAY)).toBe(3);
    expect(hoursFree(s, T0 + 2 * HOUR + 5)).toBe(2);
    expect(daysFree({}, T0)).toBe(0);
  });

  it('a slip resets days free to 0 but keeps total and best', () => {
    const s = { freeSince: T0, bankedFreeDays: 0, bestStreakDays: 0 };
    const after = applySlip(s, T0 + 10 * DAY);
    expect(daysFree(after, T0 + 10 * DAY)).toBe(0);
    expect(totalFreeDays(after, T0 + 10 * DAY)).toBe(10);
    expect(bestStreak(after, T0 + 12 * DAY)).toBe(10);
    expect(totalFreeDays(after, T0 + 15 * DAY)).toBe(15);
  });
});

describe('healing timeline unlocks', () => {
  const wins = [
    { when: '1 day', days: 1 },
    { when: '3 days', days: 3 },
    { when: '1 week', days: 7 },
    { when: '2 weeks', days: 14 },
    { when: '1 month', days: 30 },
    { when: '1 month', days: 30 },
  ];

  it('reaches wins on time and counts down to the next one', () => {
    expect(winState(wins[2], 7, 7)).toEqual({ reached: true });
    expect(winState(wins[3], 12, 12)).toEqual({ reached: false, inDays: 2 });
    expect(nextWin(wins, 12, 12)).toEqual({ win: wins[3], inDays: 2 });
  });

  it('keeps reached wins after a slip and restarts the countdown', () => {
    // best run 10 days, slipped, now 1 day into a new run
    expect(winState(wins[2], 10, 1)).toEqual({ reached: true });
    expect(winState(wins[3], 10, 1)).toEqual({ reached: false, inDays: 13 });
  });

  it('groups wins by time, earliest first (the order the body heals)', () => {
    const groups = groupWins(wins);
    expect(groups.map((g) => g.when)).toEqual(['1 day', '3 days', '1 week', '2 weeks', '1 month']);
    expect(groups[groups.length - 1].wins).toHaveLength(2);
  });

  it('returns null when every win is reached', () => {
    expect(nextWin(wins, 40, 40)).toBeNull();
  });
});

describe('badges and milestones', () => {
  const badges = [
    { id: 'program-1', group: 'program' as const, day: 1 },
    { id: 'program-7', group: 'program' as const, day: 7 },
    { id: 'milestone-3', group: 'milestone' as const, day: 3 },
    { id: 'milestone-30', group: 'milestone' as const, day: 30 },
  ];
  it('earns program badges by finished days and milestones by best run', () => {
    expect([...earnedBadges(badges, [0, 1], 3)].sort()).toEqual(['milestone-3', 'program-1']);
  });
  it('lists milestones not yet shown', () => {
    expect(pendingMilestones(8, [1])).toEqual([3, 7]);
  });
});

describe('daily check-in rules (first match wins)', () => {
  const ok = { mood: 'ok', sleep: 'ok', cravings: 'none', drank: false } as const;
  const today = '2026-12-16';
  const bad = (date: string): CheckInRecord => ({ ...ok, sleep: 'badly', date });

  it('Yes to drinking opens the slip flow before anything else', () => {
    expect(checkInOutcome({ ...ok, drank: true, mood: 'hard' }, [], today)).toBe('slip');
  });
  it('Hard or Strong opens the SOS script', () => {
    expect(checkInOutcome({ ...ok, mood: 'hard' }, [], today)).toBe('sos');
    expect(checkInOutcome({ ...ok, cravings: 'strong' }, [], today)).toBe('sos');
  });
  it('Badly 3 nights in a row shows the sleep message', () => {
    const history = [bad('2026-12-14'), bad('2026-12-15')];
    expect(threeBadNights('badly', history, today)).toBe(true);
    expect(checkInOutcome({ ...ok, sleep: 'badly' }, history, today)).toBe('badNights');
  });
  it('does not count nights that are not in a row', () => {
    expect(threeBadNights('badly', [bad('2026-12-13'), bad('2026-12-15')], today)).toBe(false);
  });
  it('A few cravings and the default reply', () => {
    expect(checkInOutcome({ ...ok, cravings: 'few' }, [], today)).toBe('fewCravings');
    expect(checkInOutcome(ok, [], today)).toBe('default');
  });
  it('shows the "I feel unwell" link on Days 8 to 14 only', () => {
    expect(showsUnwellLink(7)).toBe(false);
    expect(showsUnwellLink(8)).toBe(true);
    expect(showsUnwellLink(14)).toBe(true);
    expect(showsUnwellLink(15)).toBe(false);
  });
});

describe('copy helpers', () => {
  it('fills placeholders and leaves unknown ones', () => {
    expect(fill('Day [day X] free', { 'day X': 12 })).toBe('Day 12 free');
    expect(fill('Hi [first name]', {})).toBe('Hi [first name]');
  });
  it('strips and lists source tags', () => {
    const t = 'It causes cancer [WHO 2023]. It raises blood pressure [NHS].';
    expect(stripSources(t)).toBe('It causes cancer. It raises blood pressure.');
    expect(sourcesOf(t)).toEqual(['WHO 2023', 'NHS']);
  });
  it('strips pause markers', () => {
    expect(stripPauses('Breathe in slowly. (pause) And out. (pause 3s)')).toBe('Breathe in slowly. And out.');
  });
  it('builds the reasons strip for two, one or no reasons', () => {
    const two = 'You stop for [reason 1] and [reason 2].';
    const one = 'You stop for [reason 1].';
    expect(reasonsStrip(['my kids', 'my sleep', 'money'], two, one)).toBe('You stop for my kids and my sleep.');
    expect(reasonsStrip(['my kids', ' '], two, one)).toBe('You stop for my kids.');
    expect(reasonsStrip([], two, one)).toBeNull();
  });
});
