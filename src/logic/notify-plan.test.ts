import { after, generated } from '@/content';

import { planNotifications, type PlanInput } from './notify-plan';
import { DAY_GAP_MS } from './program';
import { DAY, HOUR } from './time';

const NOW = new Date(2026, 11, 10, 9, 0).getTime();

const input = (over: Partial<PlanInput> = {}): PlanInput => ({
  now: NOW,
  program: { completedAt: {}, route: 'safe' },
  privateNotifications: true,
  reminders: { morning: true, trigger: true, night: true, checkIn: true },
  times: { drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
  bestStreakDays: 0,
  moneyFor: (d) => `${d * 10} AED`,
  texts: generated.push as unknown as PlanInput['texts'],
  healthWinDays: after.healthWins.map((w) => w.days),
  coachName: 'Maya',
  ...over,
});

describe('notification plan', () => {
  it('reminds the user when the next day opens, using the private text by default', () => {
    const plan = planNotifications(input({ program: { completedAt: { 0: NOW - HOUR }, route: 'safe' } }));
    const lesson = plan.find((p) => p.id === 'lesson-1')!;
    expect(lesson.at).toBe(NOW - HOUR + DAY_GAP_MS);
    expect(lesson.body).toBe('You have a new message.');
    expect(lesson.full).toBe('Day 1 is ready. 20 minutes to see how the trap works.');
  });

  it('shows the full text on the lock screen only when private notifications are off', () => {
    const plan = planNotifications(
      input({ privateNotifications: false, program: { completedAt: { 0: NOW - HOUR }, route: 'safe' } }),
    );
    expect(plan.find((p) => p.id === 'lesson-1')!.body).toBe('Day 1 is ready. 20 minutes to see how the trap works.');
  });

  it('uses the doctor-plan wording for Day 7 on the withdrawal route', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, NOW - HOUR])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' } } }));
    expect(plan.find((p) => p.id === 'lesson-7')!.full).toMatch(/Follow your doctor's plan first/);
  });

  it('sends the doctor reminder 3 days after "Remind me later", then every 3 days', () => {
    const plan = planNotifications(input({ program: { completedAt: {}, route: 'withdrawal' }, doctorRemindLaterAt: NOW }));
    const doc = plan.filter((p) => p.id.startsWith('doctor-')).map((p) => p.at);
    expect(doc).toEqual([NOW + 3 * DAY, NOW + 6 * DAY, NOW + 9 * DAY]);
    expect(plan.find((p) => p.id === 'doctor-0')!.body).toBe('You have a reminder. Tap to see.');
  });

  it('schedules daily scripts and the check-in after Day 7, never mentioning alcohol in private text', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, NOW - 3 * DAY])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'safe' }, freeSince: NOW - 3 * DAY }));
    const morning = plan.filter((p) => p.id.startsWith('morning-'));
    expect(morning.length).toBeGreaterThanOrEqual(6);
    const checkin = plan.find((p) => p.id.startsWith('checkin-'))!;
    expect(new Date(checkin.at).getHours()).toBe(22); // 19:00 + 3 h
    const trigger = plan.find((p) => p.id.startsWith('trigger-'))!;
    expect(new Date(trigger.at).getHours()).toBe(18); // 1 hour before 19:00
    for (const p of plan) expect(p.body).not.toMatch(/alcohol|drink|saved|free/i);
    expect(plan.length).toBeLessThanOrEqual(60);
  });

  it('does not send after-Day-7 reminders the user switched off', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, NOW - 3 * DAY])) as never;
    const plan = planNotifications(
      input({
        program: { completedAt, route: 'safe' },
        freeSince: NOW - 3 * DAY,
        reminders: { morning: false, trigger: true, night: true, checkIn: true },
      }),
    );
    expect(plan.some((p) => p.id.startsWith('morning-'))).toBe(false);
  });

  it('announces milestones and new health wins on time', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, NOW - HOUR])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'safe' }, freeSince: NOW - HOUR }));
    expect(plan.find((p) => p.id === 'milestone-1')!.at).toBe(NOW - HOUR + DAY);
    // Day 14 is a milestone in version 3, so its health win is not sent twice.
    expect(plan.some((p) => p.id === 'win-14')).toBe(false);
    expect(plan.find((p) => p.id === 'milestone-14')!.at).toBe(NOW - HOUR + 14 * DAY);
  });
});

describe('version 3 safety pushes', () => {
  it('sends the doctor reminder daily for pregnant_dependent and stops after an outcome opens Day 7', () => {
    const daily = planNotifications(input({ program: { completedAt: {}, route: 'withdrawal', pregnancy: 'pregnant_dependent' }, doctorRemindLaterAt: NOW }));
    const at = daily.filter((p) => p.id.startsWith('doctor-')).map((p) => p.at);
    expect(at[1] - at[0]).toBe(DAY);
    const done = planNotifications(input({ program: { completedAt: {}, route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' } }, doctorRemindLaterAt: NOW }));
    expect(done.some((p) => p.id.startsWith('doctor-'))).toBe(false);
    const noDate = planNotifications(input({ program: { completedAt: {}, route: 'medicine', doctorPlan: { outcome: 'medicine', date: null } }, doctorRemindLaterAt: NOW }));
    expect(noDate.some((p) => p.id.startsWith('doctor-'))).toBe(true);
  });

  it('sends the 0.4c Day 3 push to check users when Day 3 opens', () => {
    const completedAt = { 0: NOW - 30 * HOUR, 1: NOW - 20 * HOUR, 2: NOW - HOUR };
    const plan = planNotifications(input({ program: { completedAt, route: 'check' } }));
    expect(plan.find((p) => p.id === 'safety-check-day3')).toMatchObject({ at: NOW - HOUR + DAY_GAP_MS, route: '/doctor-summary' });
  });

  it('sends recent stoppers a morning body check until 7 days after the stop date', () => {
    const plan = planNotifications(input({ recentStopUntil: NOW + 2 * DAY }));
    expect(plan.filter((p) => p.id.startsWith('safety-recent-')).length).toBe(2);
  });

  it('sends the 12-hour body check after Day 7, then Days 9 and 10 at wake-up', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, NOW - 100 * HOUR])) as Record<number, number>;
    const plan = planNotifications(input({ program: { completedAt: { ...completedAt, 7: NOW - HOUR }, route: 'safe' }, freeSince: NOW - HOUR }));
    expect(plan.find((p) => p.id === 'safety-body-12h')!.route).toBe('/check-in?body=1');
    expect(plan.some((p) => p.id === 'safety-body-day9')).toBe(true);
    expect(plan.some((p) => p.id === 'safety-body-day10')).toBe(true);
  });

  describe('day before Day 7 and "Remind me to book"', () => {
    const six = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, NOW - HOUR])) as Record<number, number>;
    const day7Date = '2026-12-14';

    it('sends the drink-path text the day before Day 7, at the usual drinking time', () => {
      const plan = planNotifications(input({ program: { completedAt: six, route: 'safe', day7Date } }));
      const p = plan.find((x) => x.id === 'day-before-7')!;
      expect(p.at).toBe(new Date(2026, 11, 13, 19, 0).getTime());
      expect(p.full).toBe('Day 7 is tomorrow. Buy one drink only. Find 30 quiet minutes.');
      expect(p.body).toBe('You have a new message.');
    });

    it('sends the no-drink text for users on the no-drink Day 7', () => {
      const plan = planNotifications(input({ program: { completedAt: six, route: 'safe', day7Date, alreadyStopped: true } }));
      expect(plan.find((x) => x.id === 'day-before-7')!.full).toBe('Day 7 is tomorrow. Find 30 quiet minutes.');
      const liver = planNotifications(input({ program: { completedAt: six, route: 'safe', day7Date, liver: true } }));
      expect(liver.find((x) => x.id === 'day-before-7')!.full).toBe('Day 7 is tomorrow. Find 30 quiet minutes.');
    });

    it('sends nothing without a date, after Day 7, for a redo, a baby flag or a doctor-plan stop day', () => {
      const has = (program: PlanInput['program']) => planNotifications(input({ program })).some((x) => x.id === 'day-before-7');
      expect(has({ completedAt: six, route: 'safe' })).toBe(false);
      expect(has({ completedAt: { ...six, 7: NOW - HOUR }, route: 'safe', day7Date })).toBe(false);
      expect(has({ completedAt: six, route: 'safe', day7Date, redo: true })).toBe(false);
      expect(has({ completedAt: six, route: 'safe', day7Date, pregnancy: 'trying_stop_now' })).toBe(false);
      expect(has({ completedAt: six, route: 'withdrawal', day7Date, doctorPlan: { outcome: 'taper', date: day7Date } })).toBe(false);
      expect(has({ completedAt: six, route: 'withdrawal', day7Date, doctorPlan: { outcome: 'safeAlone' } })).toBe(true);
    });

    it('sends the health reminder once, at the saved time', () => {
      const at = NOW + 22 * HOUR;
      const p = planNotifications(input({ healthRemindAt: at })).find((x) => x.id === 'health-book')!;
      expect(p.at).toBe(at);
      expect(p.full).toBe('Book your blood pressure and liver check. It takes 2 minutes to book.');
      expect(p.body).toBe('You have a reminder. Tap to see.');
      expect(planNotifications(input({ healthRemindAt: NOW - HOUR })).some((x) => x.id === 'health-book')).toBe(false);
    });
  });
});
