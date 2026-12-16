/**
 * Plans local notifications for the next few days. Pure: the service in
 * src/services/notifications.ts cancels everything and schedules this list
 * whenever the state changes or the app opens.
 *
 * Private notifications (On by default) put only the private text on the lock
 * screen; the full text is kept in the payload and shown inside the app.
 */
import type { PushText } from '@/content/generated-modules';

import { fill } from './copy';
import { dayStatus, type ProgramDay, type ProgramState } from './program';
import { atClock, DAY, HOUR, MINUTE, parseClock } from './time';

export interface PlannedNotification {
  id: string;
  at: number;
  /** Shown on the lock screen. */
  body: string;
  /** Always the full text; shown in-app when the alert is opened. */
  full: string;
  route: string;
}

export interface PlanInput {
  now: number;
  program: ProgramState;
  privateNotifications: boolean;
  reminders: { morning: boolean; trigger: boolean; night: boolean; checkIn: boolean };
  times?: { drinkingTime: string; wakeTime: string; bedTime: string };
  freeSince?: number;
  bestStreakDays: number;
  doctorRemindLaterAt?: number;
  coachCallAt?: number;
  /** Formats money saved by a given number of free days. */
  moneyFor: (freeDays: number) => string;
  usualDrinkingTimeLabel?: string;
  texts: {
    lesson: Record<number | 'evening', PushText>;
    morning: PushText[];
    trigger: PushText[];
    night: PushText[];
    checkIn: PushText[];
    milestones: (PushText & { day: number })[];
    healthWin: PushText[];
    doctor: PushText[];
    coachCall: PushText[];
    missed: PushText[];
  };
  healthWinDays: number[];
  coachName: string;
}

export const HORIZON_DAYS = 7;

export function planNotifications(input: PlanInput): PlannedNotification[] {
  const { now, texts } = input;
  const out: PlannedNotification[] = [];
  const add = (id: string, at: number, t: PushText, vars: Record<string, string | number>, route: string) => {
    if (at <= now) return;
    const full = fill(t.full, vars);
    out.push({ id, at, full, body: input.privateNotifications ? fill(t.private, vars) : full, route });
  };

  const p = input.program;
  const wake = parseClock(input.times?.wakeTime);
  const bed = parseClock(input.times?.bedTime);
  const drink = parseClock(input.times?.drinkingTime);

  // Lesson reminders: when the next day opens (12-hour rule), plus missed-lesson nudges.
  for (const d of [1, 2, 3, 4, 5, 6, 7] as ProgramDay[]) {
    if (p.completedAt[d] !== undefined) continue;
    const st = dayStatus(d, p, now);
    if (st.kind === 'waiting') {
      const t = d === 7 && p.route === 'doctor' ? texts.lesson[7.5] : texts.lesson[d];
      add(`lesson-${d}`, st.opensAt, t, {}, '/');
    }
    if (st.kind === 'waiting' || st.kind === 'open') {
      const opened = st.kind === 'waiting' ? st.opensAt : st.since;
      // No more than once every 3 days.
      add(`missed-${d}-1`, opened + 3 * DAY, texts.missed[0], {}, '/');
      add(`missed-${d}-2`, opened + 6 * DAY, texts.missed[1], { 'next lesson day': d }, '/');
    }
    break;
  }

  // Doctor reminder: 3 days after "Remind me later", then every 3 days until they update.
  if (p.route === 'doctor' && !p.doctorPlanConfirmed && input.doctorRemindLaterAt !== undefined) {
    let at = input.doctorRemindLaterAt + 3 * DAY;
    while (at <= now) at += 3 * DAY;
    for (let i = 0; i < 3; i++) add(`doctor-${i}`, at + i * 3 * DAY, texts.doctor[0], {}, '/doctor');
  }

  if (input.coachCallAt) {
    add('coach-call', input.coachCallAt - HOUR, texts.coachCall[0], { 'coach name': input.coachName }, '/coach');
  }

  const free = input.freeSince;
  if (free === undefined || p.completedAt[7] === undefined) return sorted(out);

  // First night as a non-drinker.
  if (bed !== null) add('day7-evening', atClock(free, bed - 30), texts.lesson.evening, {}, '/script?kind=night');

  // Daily scripts and check-in from Day 8 (the first full day after the promise).
  for (let i = 0; i < HORIZON_DAYS; i++) {
    const dayStart = atClock(now, 0, i);
    const dayX = Math.floor((dayStart + 12 * HOUR - free) / DAY);
    if (dayX < 1) continue;
    const money = input.moneyFor(dayX);
    const vars = { 'day X': dayX, 'money saved': money, 'usual drinking time': input.usualDrinkingTimeLabel ?? '' };
    if (input.reminders.morning && wake !== null) {
      add(`morning-${i}`, atClock(now, wake, i), texts.morning[dayX % texts.morning.length], vars, '/script?kind=morning');
    }
    if (input.reminders.trigger && drink !== null) {
      add(`trigger-${i}`, atClock(now, drink - 60, i), texts.trigger[dayX % texts.trigger.length], vars, '/script?kind=trigger');
    }
    if (input.reminders.night && bed !== null) {
      add(`night-${i}`, atClock(now, bed - 30, i), texts.night[dayX % texts.night.length], vars, '/script?kind=night');
    }
    // Sent at the usual drinking time plus 3 hours.
    if (input.reminders.checkIn && drink !== null) {
      add(`checkin-${i}`, atClock(now, drink + 180, i), texts.checkIn[0], vars, '/check-in');
    }
  }

  // Milestones and health wins, on the exact anniversary of the promise.
  for (const m of texts.milestones) {
    if (m.day > input.bestStreakDays) add(`milestone-${m.day}`, free + m.day * DAY, m, {}, `/milestone?day=${m.day}`);
  }
  const milestoneDays = new Set(texts.milestones.map((m) => m.day));
  for (const d of [...new Set(input.healthWinDays)]) {
    if (d <= input.bestStreakDays || milestoneDays.has(d)) continue;
    add(`win-${d}`, free + d * DAY + 5 * MINUTE, texts.healthWin[0], { 'day X': d }, '/timeline');
  }

  return sorted(out);
}

function sorted(list: PlannedNotification[]) {
  // iOS keeps at most 64 pending local notifications: keep the soonest 60.
  return list.sort((a, b) => a.at - b.at).slice(0, 60);
}
