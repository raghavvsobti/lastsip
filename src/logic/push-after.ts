/**
 * Pushes after Day 7 beyond the daily scripts (content/full_scripts_v3.md, "Push notifications"):
 * weekend rows, morning after an event or a first, slip follow-ups, week-2, the weekly exercise,
 * the Day 28 check, the 60 and 180 day thought check, monthly cards, yearly and total-free-days
 * milestone alerts and the missed check-in push. Pure. The cap (push-cap.ts) decides which send.
 */
import type { PushText } from '@/content/generated-modules';

import { fill } from './copy';
import { twoMissedInARow } from './checkin-plan';
import { programDayNumber } from './exercises';
import { firstWeekendDate } from './home-cards';
import { cardDay, MONTHLY_IDS } from './monthly';
import type { PlannedNotification } from './notify-plan';
import { atClock, DAY, localDateKey } from './time';

export interface AfterTexts {
  weekend: PushText[];
  events: PushText[];
  slip: PushText[];
  week2: PushText[];
  monthly: PushText[];
  milestoneYears?: PushText;
  milestoneTotal?: PushText;
  missedCheckIn: PushText[];
  /** M12: the week before the one-year day (copy is pending: src/content/app-strings.ts). */
  anniversary?: PushText;
}

export interface AfterInput {
  now: number;
  privateNotifications: boolean;
  day7DoneAt: number;
  /** Start of the current run (the last drink). */
  freeSince: number;
  /** Start of the original run (Day 28 and 84 count from here; a slip does not move it). */
  firstRunAnchor: number;
  totalFreeDays: number;
  hasSlipped: boolean;
  wake: number | null;
  drink: number | null;
  drinkDays?: readonly number[] | 'varies';
  slips: readonly number[];
  datingTips?: boolean;
  checkDone?: { d28?: number };
  events: readonly { id: string; type: string; date: string; outcome: string | null; firstId?: string }[];
  firsts: readonly { id: string; label: string }[];
  /** Weekly exercises that fall due in the planning window: the service works out names, minutes and routes. */
  exercises: readonly { key: string; at: number; name: string; minutes: number; route: string }[];
  /** Planned check-in dates before today (newest first) and the dates with a check-in. */
  plannedBefore: readonly string[];
  checkInDates: ReadonlySet<string>;
  texts: AfterTexts;
}

export const HORIZON = 7;
const WAKE_PLUS = 60;

const weekdayName = (t: number) => new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(t);
const dayStart = (t: number) => atClock(t, 0);

export function planAfterPushes(i: AfterInput): PlannedNotification[] {
  const out: PlannedNotification[] = [];
  const horizonEnd = dayStart(i.now) + HORIZON * DAY;
  const add = (id: string, at: number, t: PushText | undefined, vars: Record<string, string | number>, route: string) => {
    if (!t || at <= i.now || at > horizonEnd) return;
    const full = fill(t.full, vars);
    out.push({ id, at, full, body: i.privateNotifications ? fill(t.private, vars) : full, route });
  };
  const wakeAt = (ts: number, offset = 0) => atClock(ts, (i.wake ?? 7 * 60) + WAKE_PLUS, offset);
  const pdAt = (t: number) => programDayNumber(i.day7DoneAt, t);
  const T = i.texts;
  const drink = i.drink ?? 19 * 60;

  // Weekend rows. Skipped after Day 30 for users with no weekend drinking day saved.
  const weekendSaved = Array.isArray(i.drinkDays) && i.drinkDays.some((d) => d === 5 || d === 6 || d === 0);
  const weekendDay = firstWeekendDate(i.day7DoneAt, i.drinkDays);
  const eveBefore = atClock(weekendDay, drink - 60, -1);
  if (pdAt(eveBefore) >= 8 && pdAt(eveBefore) <= 30) add('weekend-eve-first', eveBefore, T.weekend[0], {}, '/');
  if (pdAt(weekendDay) >= 8) add('weekend-first', atClock(weekendDay, drink - 120), T.weekend[1], { weekday: weekdayName(weekendDay) }, '/');
  const monday = (() => {
    for (let n = 1; n <= 7; n++) if (new Date(weekendDay + n * DAY).getDay() === 1) return dayStart(weekendDay + n * DAY + 12 * 3_600_000);
    return weekendDay + 2 * DAY;
  })();
  add('weekend-monday', wakeAt(monday), T.weekend[2], {}, '/');
  for (let n = 0; n < HORIZON; n++) {
    const day = atClock(i.now, 0, n);
    const pd = pdAt(day + 12 * 3_600_000);
    if (pd < 31 || pd > 90 || !weekendSaved) continue;
    const target = [5, 6, 0].find((d) => (i.drinkDays as number[]).includes(d));
    if (target === undefined) continue;
    const eve = new Date(day).getDay() === (target + 6) % 7;
    if (eve) add(`weekend-eve-${n}`, atClock(day, drink - 60), T.weekend[3], { weekday: weekdayName(day + DAY + 12 * 3_600_000) }, '/');
  }

  // Events and firsts: the morning after (the day before is in exercise-notify.ts).
  for (const e of i.events) {
    if (e.outcome !== null) continue;
    const [y, m, d] = e.date.split('-').map(Number);
    if (!y || !m || !d) continue;
    const date = new Date(y, m - 1, d).getTime();
    if (e.type === 'anniversary') {
      add(`event-anniversary-${e.id}`, wakeAt(date, -7), T.anniversary, {}, '/monthly/m12');
      continue;
    }
    const first = e.firstId ? i.firsts.find((f) => f.id === e.firstId) : undefined;
    const route = first ? `/ongoing/first-after?item=${first.id}` : `/ongoing/event-after?item=${e.id}`;
    add(`event-after-${e.id}`, wakeAt(date, 1), T.events[2], { event: e.type }, route);
  }

  // Slip follow-up: the morning after, and 3 days after.
  const lastSlip = [...i.slips].sort((a, b) => b - a)[0];
  if (lastSlip !== undefined) {
    add('slip-1', wakeAt(lastSlip, 1), T.slip[0], { 'total free days': i.totalFreeDays }, '/');
    add('slip-3', wakeAt(lastSlip, 3), T.slip[1], {}, '/');
  }

  // Week-2 warning on Day 12.
  add('week2', wakeAt(dayStart(i.day7DoneAt), 5), T.week2[0], {}, '/');

  // Weekly exercise, the Day 28 check and the 60 and 180 day thought check.
  for (const e of i.exercises) add(`exercise-${e.key}`, e.at, T.week2[1], { 'exercise name': e.name, minutes: e.minutes }, e.route);
  if (i.checkDone?.d28 === undefined) add('check-28', wakeAt(i.firstRunAnchor, 28), T.week2[2], {}, '/day28-check');
  for (const n of [60, 180]) add(`thought-${n}`, wakeAt(i.freeSince, n), T.week2[3], {}, '/ongoing/thought-check?item=first');

  // Monthly cards M4 to M12: one push on the day each card first shows.
  MONTHLY_IDS.forEach((id, idx) => add(`monthly-${id}`, wakeAt(i.freeSince, cardDay(id, i.datingTips ?? true)), T.monthly[idx], {}, `/monthly/${id}`));

  // Milestone alerts the table keeps as rows: years from 2 (not 4) and each year after 5, and total free days for users with a slip.
  if (T.milestoneYears) {
    for (let y = 2; y <= 80; y++) {
      if (y === 4) continue;
      add(`milestone-${y * 365}`, i.freeSince + y * 365 * DAY, T.milestoneYears, { N: y }, `/milestone?day=${y * 365}`);
    }
  }
  if (T.milestoneTotal && i.hasSlipped) {
    for (const n of [100, 365]) {
      if (i.totalFreeDays < n) add(`milestone--${n}`, i.now + (n - i.totalFreeDays) * DAY, T.milestoneTotal, { 'total free days': n }, `/milestone?day=-${n}`);
    }
  }

  // Missed check-ins: two planned check-ins in a row missed, at most once a week.
  if (twoMissedInARow(i.plannedBefore, i.checkInDates)) {
    const week = localDateKey(dayStart(i.now) - new Date(i.now).getDay() * DAY);
    add(`missed-checkin-${week}`, wakeAt(i.now, 1), T.missedCheckIn[0], {}, '/check-in');
  }
  return out;
}

/** Ids of weekend pushes: they replace that day's before-trigger push (slot 1). */
export const REPLACES_TRIGGER = /^weekend-(eve-first|first|eve-\d+)$/;
