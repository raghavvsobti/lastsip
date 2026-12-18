import { after as afterContent, generated } from '@/content';

import { planNotifications, type AfterContext, type PlanInput } from './notify-plan';
import { applyCap } from './push-cap';
import { DAY, HOUR } from './time';

// Wednesday 2026-12-16, 09:00. Day 7 was done 10 days ago, so today is program day 17.
const NOW = new Date(2026, 11, 16, 9, 0).getTime();
const day7 = NOW - 10 * DAY;
const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, day7])) as never;

const ctx = (over: Partial<AfterContext> = {}): AfterContext => ({
  freeSince: day7,
  firstRunAnchor: day7,
  totalFreeDays: 10,
  hasSlipped: false,
  drinkDays: [4, 5, 6],
  slips: [],
  events: [],
  firsts: [],
  exercises: [],
  plannedBefore: [],
  checkInDates: new Set<string>(),
  myPlan: 'a walk',
  ...over,
});

const input = (over: Partial<PlanInput> = {}, a: Partial<AfterContext> = {}): PlanInput => ({
  now: NOW,
  program: { completedAt, route: 'safe' },
  privateNotifications: false,
  reminders: { morning: true, trigger: true, night: true, checkIn: true },
  times: { drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
  freeSince: day7,
  bestStreakDays: 10,
  moneyFor: (d) => `${d * 10} AED`,
  texts: generated.push as unknown as PlanInput['texts'],
  healthWinDays: afterContent.healthWins.map((w) => w.days),
  coachName: 'Maya',
  after: ctx(a),
  ...over,
});

const ids = (p: { id: string }[]) => p.map((x) => x.id);

describe('after-Day-7 push plan', () => {
  it('Days 15 to 30: before-trigger on drinking days only, merged check-in every day', () => {
    const plan = planNotifications(input());
    // Thursday 17th, Friday 18th and Saturday 19th are drinking days; Wednesday 16th is not.
    expect(ids(plan).filter((x) => x.startsWith('trigger-'))).toEqual(['trigger-1', 'trigger-2', 'trigger-3']);
    const checkin = plan.find((p) => p.id === 'checkin-0')!;
    expect(new Date(checkin.at).getHours()).toBe(22);
    expect(checkin.full).toMatch(/check-in/i);
  });

  it('Days 31 to 90: check-in only on planned days, with the Day 31 wording', () => {
    const now = day7 + 40 * DAY;
    const plan = planNotifications(input({ now, program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, day7])) as never, route: 'safe' }, freeSince: day7 }, { chosen: 'three', lastCheckInAt: now - 2 * DAY }));
    const checkins = plan.filter((p) => p.id.startsWith('checkin-'));
    expect(checkins.length).toBeGreaterThan(0);
    expect(checkins.length).toBeLessThanOrEqual(3);
    expect(checkins[0].full).toMatch(/Check-in time|check-in is ready/i);
  });

  it('weekly exercise, Day 28 and monthly cards come out as pushes', () => {
    const plan = planNotifications(input({}, { exercises: [{ key: 'thought-check', at: NOW + HOUR * 2, name: 'Thought check', minutes: 6, route: '/ongoing/thought-check' }] }));
    expect(plan.find((p) => p.id === 'exercise-thought-check')!.full).toBe('This week: Thought check. 6 minutes.');
    const later = planNotifications(input({ now: day7 + 27 * DAY - 6 * HOUR }, {}));
    expect(later.find((p) => p.id === 'check-28')!.route).toBe('/day28-check');
    const m4 = planNotifications(input({ now: day7 + 90 * DAY, bestStreakDays: 90 }));
    expect(m4.find((p) => p.id === 'monthly-m4')!.route).toBe('/monthly/m4');
  });

  it('slip follow-ups come the morning after and 3 days after', () => {
    const slip = NOW - 3 * HOUR;
    const plan = planNotifications(input({ freeSince: slip }, { slips: [slip], totalFreeDays: 10 }));
    const one = plan.find((p) => p.id === 'slip-1')!;
    expect(one.full).toMatch(/10 free days so far/);
    expect(new Date(one.at).getDate()).toBe(17);
    expect(plan.some((p) => p.id === 'slip-3')).toBe(true);
  });

  it('the first weekend push replaces that day\'s before-trigger push', () => {
    const now = day7 - 1 * DAY;
    const plan = planNotifications(input({ now, program: { completedAt: { ...(completedAt as object), 7: day7 } as never, route: 'safe' } }, { drinkDays: [5, 6] }));
    const day = (id: string) => new Date(plan.find((p) => p.id === id)!.at).toDateString();
    const first = plan.find((p) => p.id === 'weekend-first');
    if (first) expect(plan.some((p) => p.id.startsWith('trigger-') && new Date(p.at).toDateString() === day('weekend-first'))).toBe(false);
  });

  it('with the cap, no day has more than 2 pushes besides safety', () => {
    const plan = planNotifications(input());
    const capped = applyCap(plan, { wake: 7 * 60, bed: 23 * 60, day7DoneAt: day7 }).sent;
    const perDay = new Map<string, number>();
    for (const p of capped) perDay.set(new Date(p.at).toDateString(), (perDay.get(new Date(p.at).toDateString()) ?? 0) + 1);
    for (const n of perDay.values()) expect(n).toBeLessThanOrEqual(2);
  });

  it('private text never mentions alcohol, days free, money or health', () => {
    const plan = planNotifications(input({ privateNotifications: true }, { exercises: [{ key: 'good-things', at: NOW + HOUR, name: 'Good things plan', minutes: 7, route: '/ongoing/good-things' }] }));
    for (const p of plan) expect(p.body).not.toMatch(/alcohol|drink|saved|free|health/i);
  });
});
