import { after, generated } from '@/content';

import { planNotifications, type PlanInput } from './notify-plan';
import { DAY_GAP_MS } from './program';
import { DAY, HOUR } from './time';

const NOW = new Date(2026, 11, 10, 9, 0).getTime();

const input = (over: Partial<PlanInput> = {}): PlanInput => ({
  now: NOW,
  program: { completedAt: {}, route: 'safe', doctorPlanConfirmed: false },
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
    const plan = planNotifications(input({ program: { completedAt: { 0: NOW - HOUR }, route: 'safe', doctorPlanConfirmed: false } }));
    const lesson = plan.find((p) => p.id === 'lesson-1')!;
    expect(lesson.at).toBe(NOW - HOUR + DAY_GAP_MS);
    expect(lesson.body).toBe('You have a new message.');
    expect(lesson.full).toBe('Day 1 is ready. 20 minutes to see how the trap works.');
  });

  it('shows the full text on the lock screen only when private notifications are off', () => {
    const plan = planNotifications(
      input({ privateNotifications: false, program: { completedAt: { 0: NOW - HOUR }, route: 'safe', doctorPlanConfirmed: false } }),
    );
    expect(plan.find((p) => p.id === 'lesson-1')!.body).toBe('Day 1 is ready. 20 minutes to see how the trap works.');
  });

  it('uses the doctor wording for Day 7 on the 0.4b route', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, NOW - HOUR])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'doctor', doctorPlanConfirmed: true } }));
    expect(plan.find((p) => p.id === 'lesson-7')!.full).toMatch(/Follow your doctor's plan first/);
  });

  it('sends the doctor reminder 3 days after "Remind me later", then every 3 days', () => {
    const plan = planNotifications(input({ program: { completedAt: {}, route: 'doctor', doctorPlanConfirmed: false }, doctorRemindLaterAt: NOW }));
    const doc = plan.filter((p) => p.id.startsWith('doctor-')).map((p) => p.at);
    expect(doc).toEqual([NOW + 3 * DAY, NOW + 6 * DAY, NOW + 9 * DAY]);
    expect(plan.find((p) => p.id === 'doctor-0')!.body).toBe('You have a reminder. Tap to see.');
  });

  it('schedules daily scripts and the check-in after Day 7, never mentioning alcohol in private text', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, NOW - 3 * DAY])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'safe', doctorPlanConfirmed: false }, freeSince: NOW - 3 * DAY }));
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
        program: { completedAt, route: 'safe', doctorPlanConfirmed: false },
        freeSince: NOW - 3 * DAY,
        reminders: { morning: false, trigger: true, night: true, checkIn: true },
      }),
    );
    expect(plan.some((p) => p.id.startsWith('morning-'))).toBe(false);
  });

  it('announces milestones and new health wins on time', () => {
    const completedAt = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, NOW - HOUR])) as never;
    const plan = planNotifications(input({ program: { completedAt, route: 'safe', doctorPlanConfirmed: false }, freeSince: NOW - HOUR }));
    expect(plan.find((p) => p.id === 'milestone-1')!.at).toBe(NOW - HOUR + DAY);
    expect(plan.find((p) => p.id === 'win-14')!.full).toBe('New health win on Day 14. Tap to see what your body did.');
  });
});
