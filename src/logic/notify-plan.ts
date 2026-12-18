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
import { plannedToday, frequencyNow, type Frequency } from './checkin-plan';
import { addDays, dateStart, day7Lock, day7NoDrink, doctorReminderEveryDays, showsDay7DatePicker } from './day7';
import { programDayNumber } from './exercises';
import { isDrinkingDay } from './money';
import { planAfterPushes, REPLACES_TRIGGER, type AfterInput, type AfterTexts } from './push-after';
import { day7Context, dayStatus, type ProgramDay, type ProgramState } from './program';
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

/** What the after-Day-7 schedule needs beyond the base plan (workstream E). Without it the plan keeps its Day 0 to 7 shape. */
export type AfterContext = Omit<AfterInput, 'now' | 'privateNotifications' | 'day7DoneAt' | 'wake' | 'drink' | 'texts'> & {
  chosen?: Frequency;
  slipLastAt?: number;
  dailyUntil?: number;
  lastCheckInAt?: number;
  /** "[my plan]" for before-trigger text 5 (hidden when empty). */
  myPlan?: string;
  /** Profile, Reminders, "Morning script" On after Day 14. */
  morningScriptOn?: boolean;
  lastGoodThing?: string;
};

export interface PlanInput {
  now: number;
  program: ProgramState;
  privateNotifications: boolean;
  reminders: { morning: boolean; trigger: boolean; night: boolean; checkIn: boolean };
  times?: { drinkingTime: string; wakeTime: string; bedTime: string };
  freeSince?: number;
  bestStreakDays: number;
  doctorRemindLaterAt?: number;
  /** `recentStop` users: the end of the 7 days after `stopDate` (body-check push every morning until then). */
  recentStopUntil?: number;
  coachCallAt?: number;
  /** 0.6e "Remind me to book": when the push goes out (next day, 2 hours after wake-up time). */
  healthRemindAt?: number;
  /** Formats money saved by a given number of free days. */
  moneyFor: (freeDays: number) => string;
  usualDrinkingTimeLabel?: string;
  texts: {
    lesson: Record<number | 'evening' | 'redo7', PushText>;
    safety: PushText[];
    morning: PushText[];
    trigger: PushText[];
    night: PushText[];
    checkIn: PushText[];
    milestones: (PushText & { day: number })[];
    healthWin: PushText[];
    doctor: PushText[];
    coachCall: PushText[];
    missed: PushText[];
    /** Day before Day 7: drink path, no-drink path. */
    dayBefore7?: PushText[];
    /** 0.6e "Remind me to book". */
    health?: PushText[];
    eveningMerged?: PushText[];
    checkInMerged?: PushText[];
    checkInLater?: PushText[];
    morningGood?: PushText[];
  } & Partial<AfterTexts>;
  after?: AfterContext;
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
      const doctorPlanUser = (p.route === 'withdrawal' || p.route === 'medicine' || (p.pregnancy ?? 'none').endsWith('_dependent')) && p.doctorPlan?.outcome !== undefined;
      const t = d === 7 && p.redo ? texts.lesson.redo7 : d === 7 && doctorPlanUser ? texts.lesson[7.5] : texts.lesson[d];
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

  // Doctor reminder (safety): after "Remind me later", every 3 days (daily for pregnant_dependent and
  // bf_dependent), until a 0.4b-plan outcome opens Day 7 or names a day.
  const every = doctorReminderEveryDays(p.route ?? 'safe', p.pregnancy ?? 'none');
  const lock = day7Lock(day7Context(p));
  if (every !== null && (lock === 'doctorPlan' || lock === 'setStopDay') && input.doctorRemindLaterAt !== undefined) {
    let at = input.doctorRemindLaterAt + every * DAY;
    while (at <= now) at += every * DAY;
    for (let i = 0; i < 3; i++) add(`doctor-${i}`, at + i * every * DAY, texts.doctor[0], {}, '/doctor');
  }

  // 0.4c users, Day 3 (safety): when Day 3 opens.
  if (p.route === 'check' && p.completedAt[3] === undefined) {
    const st = dayStatus(3, p, now);
    if (st.kind === 'waiting') add('safety-check-day3', st.opensAt, texts.safety[0], {}, '/doctor-summary');
  }

  // Recent stoppers (safety): body check every morning until 7 days after the stop date.
  if (input.recentStopUntil !== undefined && wake !== null) {
    for (let i = 0; i < HORIZON_DAYS; i++) {
      const at = atClock(now, wake, i);
      if (at <= input.recentStopUntil) add(`safety-recent-${i}`, at, texts.safety[1], {}, '/check-in?body=1');
    }
  }

  // Day before Day 7, at the usual drinking time (priority 3). Drink path and no-drink path. Users whose Day 7
  // follows a doctor's plan (0.4b-plan options 1 to 3) have their own Day 7 push and no chosen date.
  const day7Ctx = day7Context(p);
  if (texts.dayBefore7 && p.day7Date && p.completedAt[7] === undefined && showsDay7DatePicker({ route: p.route ?? 'safe', baby: p.pregnancy ?? 'none', alreadyStopped: p.alreadyStopped, redo: p.redo, doctorPlan: p.doctorPlan }, '6.5d')) {
    const t = texts.dayBefore7[day7NoDrink(day7Ctx) ? 1 : 0];
    if (t) add('day-before-7', atClock(dateStart(addDays(p.day7Date, -1)), drink ?? 19 * 60), t, {}, '/');
  }

  // 0.6e "Remind me to book" (once).
  if (input.healthRemindAt !== undefined && texts.health?.[0]) add('health-book', input.healthRemindAt, texts.health[0], {}, '/health-numbers');

  if (input.coachCallAt) {
    add('coach-call', input.coachCallAt - HOUR, texts.coachCall[0], { 'coach name': input.coachName }, '/coach');
  }

  const free = input.freeSince;
  if (free === undefined || p.completedAt[7] === undefined) return sorted(out);

  // First night as a non-drinker.
  if (bed !== null) add('day7-evening', atClock(free, bed - 30), texts.lesson.evening, {}, '/script?kind=night');

  // Body check (safety): the later of 12 hours after Day 7 and wake-up time (replaces the Day 8
  // wake-up push), then Days 9 and 10 at wake-up time.
  const day7Done = p.completedAt[7]!;
  if (wake !== null) {
    add('safety-body-12h', Math.max(day7Done + 12 * HOUR, atClock(day7Done, wake, 1)), texts.safety[2], {}, '/check-in?body=1');
    for (const k of [2, 3]) add(`safety-body-day${7 + k}`, atClock(day7Done, wake, k), texts.safety[3], {}, '/check-in?body=1');
  }

  // Daily scripts and check-in from Day 8 (the first full day after the promise).
  const after = input.after;
  for (let i = 0; i < HORIZON_DAYS; i++) {
    const dayStart = atClock(now, 0, i);
    const dayX = Math.floor((dayStart + 12 * HOUR - free) / DAY);
    if (dayX < 1) continue;
    const money = input.moneyFor(dayX);
    const vars = { 'day X': dayX, 'money saved': money, 'usual drinking time': input.usualDrinkingTimeLabel ?? '', 'my plan': after?.myPlan ?? '' };
    if (!after) {
      // Saves without the after-Day-7 context keep the Day 0 shape: every group, every day.
      if (input.reminders.morning && wake !== null) add(`morning-${i}`, atClock(now, wake, i), texts.morning[dayX % texts.morning.length], vars, '/script?kind=morning');
      if (input.reminders.trigger && drink !== null) add(`trigger-${i}`, atClock(now, drink - 60, i), texts.trigger[dayX % texts.trigger.length], vars, '/script?kind=trigger');
      if (input.reminders.night && bed !== null) add(`night-${i}`, atClock(now, bed - 30, i), texts.night[dayX % texts.night.length], vars, '/script?kind=night');
      if (input.reminders.checkIn && drink !== null) add(`checkin-${i}`, atClock(now, drink + 180, i), texts.checkIn[0], vars, '/check-in');
      continue;
    }
    const midday = dayStart + 12 * HOUR;
    const pd = programDayNumber(day7Done, midday);
    const weekday = new Date(dayStart).getDay();
    const drinkingDay = isDrinkingDay(after.drinkDays, weekday, dayX);

    // Morning script: Days 8 to 14. Later, only when "Morning script" is On in Profile, Reminders.
    if (input.reminders.morning && wake !== null && (pd <= 14 || after.morningScriptOn)) {
      add(`morning-${i}`, atClock(now, wake, i), texts.morning[dayX % texts.morning.length], vars, '/script?kind=morning');
    }
    // Morning and good things, Days 15 to 90: at most 3 days a week (Tuesday, Thursday, Saturday), slot 1 only.
    if (input.reminders.morning && wake !== null && pd >= 15 && pd <= 90 && [2, 4, 6].includes(weekday) && texts.morningGood?.length) {
      const pool = texts.morningGood.filter((m) => after.lastGoodThing || !/\[good thing\]/.test(m.full));
      add(`goodmorning-${i}`, atClock(now, wake + 60, i), pool[dayX % pool.length], { ...vars, 'good thing': after.lastGoodThing ?? '' }, '/');
    }
    // Before trigger time: Days 8 to 14 every day; to Day 90 on drinking days; from Day 91 on the top 2 drinking days.
    const topTwo = Array.isArray(after.drinkDays) ? [...after.drinkDays].sort((a, b) => a - b).slice(0, 2) : [5, 6];
    const triggerDay = pd <= 14 ? true : pd <= 90 ? drinkingDay : topTwo.includes(weekday);
    if (input.reminders.trigger && drink !== null && triggerDay) {
      if (pd <= 10 && texts.eveningMerged?.length) {
        // Days 8 to 10: the merged evening push takes slot 2 (the body check takes slot 1 in the morning).
        add(`eveningm-${i}`, atClock(now, drink - 60, i), texts.eveningMerged[0], vars, '/script?kind=trigger');
      } else {
        const pool = texts.trigger.filter((m) => after.myPlan || !/\[my plan\]/.test(m.full));
        add(`trigger-${i}`, atClock(now, drink - 60, i), pool[dayX % pool.length], vars, '/script?kind=trigger');
      }
    }
    // Check-in, merged with the night script to Day 90. Days 8 to 10 show the check-in as a Home card.
    const planIn = { programDay: pd, chosen: after.chosen, slipLastAt: after.slipLastAt, dailyUntil: after.dailyUntil, drinkDays: after.drinkDays, now: midday };
    if (pd >= 11 && input.reminders.checkIn && drink !== null && plannedToday(planIn, weekday)) {
      const at = bed !== null ? Math.min(drink + 180, bed - 30) : drink + 180;
      const weekdayLabel = after.lastCheckInAt !== undefined ? new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(after.lastCheckInAt) : '';
      const daily = frequencyNow(planIn) === 'daily';
      if (pd <= 90 && daily && texts.checkInMerged?.length) {
        add(`checkin-${i}`, atClock(now, at, i), texts.checkInMerged[dayX % texts.checkInMerged.length], vars, '/check-in');
      } else if (texts.checkInLater?.length) {
        const pool = texts.checkInLater.filter((m) => weekdayLabel || !/\[weekday\]/.test(m.full));
        add(`checkin-${i}`, atClock(now, at, i), pool[dayX % pool.length], { ...vars, weekday: weekdayLabel }, '/check-in');
      }
    } else if (pd >= 11 && pd <= 90 && !input.reminders.checkIn && input.reminders.night && bed !== null) {
      add(`night-${i}`, atClock(now, bed - 30, i), texts.night[dayX % texts.night.length], vars, '/script?kind=night');
    }
    // From Day 91 the night script is its own push again.
    if (pd > 90 && input.reminders.night && bed !== null) add(`night-${i}`, atClock(now, bed - 30, i), texts.night[dayX % texts.night.length], vars, '/script?kind=night');
  }

  // Weekend, events, slip follow-up, week-2, exercises, Day 28, monthly cards and the rest of the milestone rows.
  if (after && texts.weekend && texts.events && texts.slip && texts.week2 && texts.monthly && texts.missedCheckIn) {
    const extra = planAfterPushes({
      ...after,
      now,
      privateNotifications: input.privateNotifications,
      day7DoneAt: day7Done,
      wake,
      drink,
      texts: { weekend: texts.weekend, events: texts.events, slip: texts.slip, week2: texts.week2, monthly: texts.monthly, milestoneYears: texts.milestoneYears, milestoneTotal: texts.milestoneTotal, missedCheckIn: texts.missedCheckIn, anniversary: texts.anniversary },
    });
    // The weekend rows replace slot 1 (the before-trigger push) on their day.
    const replaced = new Set(extra.filter((e) => REPLACES_TRIGGER.test(e.id)).map((e) => new Date(e.at).toDateString()));
    for (let k = out.length - 1; k >= 0; k--) if (/^trigger-/.test(out[k].id) && replaced.has(new Date(out[k].at).toDateString())) out.splice(k, 1);
    out.push(...extra);
  }

  // Milestones and health wins, on the exact anniversary of the promise.
  for (const m of texts.milestones) {
    if (m.day > input.bestStreakDays) add(`milestone-${m.day}`, free + m.day * DAY, m, { 'money saved': input.moneyFor(m.day) }, `/milestone?day=${m.day}`);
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
