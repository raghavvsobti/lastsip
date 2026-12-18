/**
 * Rules for the daily and ongoing exercises (content/exercises_v2.md and
 * content/exercises_integration_v2.md): which task a check-in asks about, the trigger
 * map order, the evening planner slots, the sleep rules, when the ongoing exercises
 * open, and the doctor-card rules from ongoing data. Pure functions only.
 */
import type { PregnancyFlag } from './safety';
import { skipsDiary } from './safety';
import { DAY } from './time';

/* ---------- Tasks and "Yesterday's task" ---------- */

export const TASK_BY_DAY = {
  0: 'count_tonight',
  1: 'wait_10',
  2: 'morning_test',
  3: 'tell_one',
  4: 'clear_one',
  5: 'first_af_drink',
  6: 'set_up_tomorrow',
  7: 'first_24h',
} as const;
export type TaskDay = keyof typeof TASK_BY_DAY;
export type TaskId = (typeof TASK_BY_DAY)[TaskDay];

/** The task the check-in asks about on a given day (Days 1 to 8), or null. */
export function yesterdaysTask(day: number): { day: TaskDay; id: TaskId } | null {
  const prev = day - 1;
  if (prev < 0 || prev > 7) return null;
  return { day: prev as TaskDay, id: TASK_BY_DAY[prev as TaskDay] };
}

/**
 * The lesson's "Yesterday's task" step shows on Days 1 to 7, never on a redo of Day 6
 * or 7, and the Day 3 check-in (the next-morning test) is hidden for the pregnancy flags.
 */
export function showsTaskCheck(day: number, opts: { redo?: boolean; pregnancy?: PregnancyFlag; stopped?: boolean }): boolean {
  if (day < 1 || day > 7) return false;
  if (skipsDiary(day, opts.redo)) return false;
  if (day === 3 && ((opts.pregnancy && opts.pregnancy !== 'none') || opts.stopped)) return false;
  return true;
}

/**
 * Task card text for a day: the pregnancy version replaces the text, and the pregnancy
 * line replaces the 0.4b extra line. `line` is 'extra04b', a pregnancy flag, or null.
 */
export function taskVariant(opts: { pregnancy: PregnancyFlag; stopped?: boolean; doctorRoute: boolean; hasPregnantText: boolean; hasExtra: boolean }): {
  pregnantText: boolean;
  line: 'extra04b' | Exclude<PregnancyFlag, 'none'> | 'stopped' | null;
} {
  // Version 3: "Line for users with the pregnancy flag" covers all six baby flags and `already_stopped`.
  if (opts.pregnancy !== 'none') return { pregnantText: opts.hasPregnantText, line: opts.pregnancy };
  if (opts.stopped) return { pregnantText: opts.hasPregnantText, line: 'stopped' };
  return { pregnantText: false, line: opts.doctorRoute && opts.hasExtra ? 'extra04b' : null };
}

/* ---------- Day 1: trigger map ---------- */

export interface RatedTrigger {
  label: string;
  strength: number;
}

/** 1.3c starts from the sliders: strongest first, ties keep the 1.2 order. */
export function orderByStrength<T extends RatedTrigger>(list: readonly T[]): T[] {
  return list.map((t, i) => ({ t, i })).sort((a, b) => b.t.strength - a.t.strength || a.i - b.i).map((x) => x.t);
}

export function moveItem<T>(list: readonly T[], from: number, to: number): T[] {
  const next = [...list];
  if (from < 0 || from >= next.length) return next;
  const clamped = Math.max(0, Math.min(next.length - 1, to));
  const [item] = next.splice(from, 1);
  next.splice(clamped, 0, item);
  return next;
}

export function topThree<T extends { rank: number }>(map: readonly T[]): T[] {
  return [...map].sort((a, b) => a.rank - b.rank).slice(0, 3);
}

/* ---------- Day 2: next-morning test ---------- */

export const BELIEF_IDS = ['relax', 'sleep', 'fun', 'stress', 'lonely'] as const;
export type BeliefId = (typeof BELIEF_IDS)[number];

/** Option index from 2.2b to the stored belief. "None of these" tests "relax". */
export function beliefFromOption(index: number): BeliefId {
  return BELIEF_IDS[index] ?? 'relax';
}

export type MorningTestReply = 'yesLower' | 'yes' | 'partly' | 'notYet' | 'didNotDrink';

export function morningTestReply(status: 'yes' | 'partly' | 'not_yet', opts: { drank: boolean; actual1h?: number | null; actualMorning?: number | null }): MorningTestReply {
  if (!opts.drank) return 'didNotDrink';
  if (status === 'partly') return 'partly';
  if (status === 'not_yet') return 'notYet';
  const { actual1h, actualMorning } = opts;
  return actual1h != null && actualMorning != null && actualMorning < actual1h ? 'yesLower' : 'yes';
}

/**
 * `gains.top`: the text answer, else the chip with the highest weight (2.2d), else the first
 * ticked chip. The first of equal weights wins.
 */
export function topGain(chips: readonly string[], text: string, weights: Readonly<Record<string, number>> = {}): string {
  if (text.trim()) return text.trim();
  let best = chips[0] || '';
  let bestWeight = weights[best] ?? 0;
  for (const chip of chips) {
    const w = weights[chip] ?? 0;
    if (w > bestWeight) {
      best = chip;
      bestWeight = w;
    }
  }
  return best;
}

/* ---------- Day 3: [Day 7 date] ---------- */

/** On Day 3: 4 days after now. After Day 6 is done: Day 6 done time + 12 h. */
export function day7DateAt(opts: { now: number; day6DoneAt?: number }): number {
  return opts.day6DoneAt !== undefined ? opts.day6DoneAt + DAY / 2 : opts.now + 4 * DAY;
}

/* ---------- Day 6: evening planner ---------- */

const toMinutes = (hhmm: string): number | null => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h < 24 && min < 60 ? h * 60 + min : null;
};
const toClock = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

/**
 * One slot each hour from 1 hour before the usual drinking time to bedtime (bedtime after
 * midnight is fine). The slot at the usual drinking time is the wave slot. Defaults 19:00 / 23:00.
 */
export function eveningSlots(drinkingTime = '19:00', bedTime = '23:00'): { time: string; isWave: boolean }[] {
  const drink = toMinutes(drinkingTime) ?? 19 * 60;
  let bed = toMinutes(bedTime) ?? 23 * 60;
  const start = drink - 60;
  if (bed <= start) bed += 1440;
  const slots: { time: string; isWave: boolean }[] = [];
  for (let t = start; t <= bed && slots.length < 12; t += 60) slots.push({ time: toClock(t), isWave: t === drink });
  if (slots.length < 2) slots.push({ time: toClock(drink), isWave: true });
  return slots;
}

/** [my plan]: the slot at the usual drinking time. */
export function myPlanFromEvening(evening: { slots: readonly { activity: string; isWave: boolean }[] } | undefined): string | undefined {
  return evening?.slots.find((s) => s.isWave && s.activity.trim())?.activity;
}

/** Home "Tonight's plan": the next slot from now (or the last one). */
export function nextSlot<T extends { time: string; activity: string }>(slots: readonly T[], nowMinutes: number): T | undefined {
  const withActivity = slots.filter((s) => s.activity.trim());
  return withActivity.find((s) => (toMinutes(s.time) ?? 0) >= nowMinutes) ?? withActivity[withActivity.length - 1];
}

/* ---------- Day 7: 24-hour plan ---------- */

export const PLAN24_MS = DAY;
export const showsPlan24Card = (savedAt: number | undefined, now: number) => savedAt !== undefined && now < savedAt + PLAN24_MS;

/* ---------- Sleep rules ---------- */

/** A rested score of 3 or lower counts as a bad night. */
export const isBadRested = (rested: number) => rested <= 3;

export type NightMap = ReadonlyMap<string, boolean>;

/** One entry per local date: a bad night from the sleep log, or a "Badly" check-in answer. The sleep log wins. */
export function nightsByDate(checkIns: readonly { date: string; sleep: string }[], sleepLog: readonly { date: string; rested: number }[]): Map<string, boolean> {
  const map = new Map<string, boolean>();
  checkIns.forEach((c) => map.set(c.date, c.sleep === 'badly'));
  sleepLog.forEach((l) => map.set(l.date, isBadRested(l.rested)));
  return map;
}

export function shiftDate(key: string, n: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

/** 3 bad nights in a row, ending today: sleep tips and "Start my sleep reset". */
export function threeBadInRow(nights: NightMap, today: string): boolean {
  return [0, 1, 2].every((n) => nights.get(shiftDate(today, -n)) === true);
}

/** 10 bad nights in the last 14: the doctor message. */
export function poorSleepTwoWeeks(nights: NightMap, today: string): boolean {
  let bad = 0;
  for (let n = 0; n < 14; n++) if (nights.get(shiftDate(today, -n)) === true) bad++;
  return bad >= 10;
}

export const POOR_SLEEP_REPEAT_MS = 14 * DAY;

/**
 * Which sleep message a check-in shows: the doctor message (10 bad nights in the last 14,
 * at most once every 14 days) before the 3-bad-nights tips with "Start my sleep reset".
 */
export function sleepRuleOutcome(nights: NightMap, today: string, opts: { now: number; doctorAt?: number }): 'doctor' | 'tips' | null {
  if (poorSleepTwoWeeks(nights, today) && (opts.doctorAt === undefined || opts.now - opts.doctorAt >= POOR_SLEEP_REPEAT_MS)) return 'doctor';
  if (threeBadInRow(nights, today)) return 'tips';
  return null;
}

/** The sleep answer implied by a filled sleep log, so check-in Question 2 can be skipped. */
export const sleepFromRested = (rested: number): 'well' | 'ok' | 'badly' => (isBadRested(rested) ? 'badly' : rested >= 7 ? 'well' : 'ok');

/** O2.3: first 3 nights' average against the last 3 nights' average. */
export function sleepResult(log: readonly { night: number; rested: number }[]): { first: number; last: number; up: boolean } | null {
  const sorted = [...log].sort((a, b) => a.night - b.night);
  if (sorted.length < 6) return null;
  const avg = (xs: { rested: number }[]) => Math.round((xs.reduce((s, x) => s + x.rested, 0) / xs.length) * 10) / 10;
  const first = avg(sorted.slice(0, 3));
  const last = avg(sorted.slice(-3));
  return { first, last, up: last > first };
}

/** Night number for today's log (1 to 14), counted from the sleep reset start date. */
export function sleepNight(startedAt: string, today: string): number {
  const [y1, m1, d1] = startedAt.split('-').map(Number);
  const [y2, m2, d2] = today.split('-').map(Number);
  const diff = Math.round((new Date(y2, m2 - 1, d2).getTime() - new Date(y1, m1 - 1, d1).getTime()) / DAY);
  return Math.max(1, Math.min(14, diff + 1));
}

/* ---------- Ongoing exercises ---------- */

export const ONGOING = ['urge-surf', 'sleep-reset', 'thought-check', 'good-things', 'event-planner', 'decision-chain', 'problem-solver', 'look-back'] as const;
export type OngoingId = (typeof ONGOING)[number];

/** The program day a given exercise first shows (Day 8 = the day after Day 7). Week n starts on Day 7(n-1)+1. */
export const FIRST_DAY: Record<OngoingId, number> = {
  'urge-surf': 8,
  'sleep-reset': 11,
  'thought-check': 15,
  'good-things': 22,
  'look-back': 22,
  'event-planner': 29,
  'decision-chain': 36,
  'problem-solver': 50,
};

const dateOnly = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};

/** Day 7 is day 7; the next calendar day is Day 8. */
export function programDayNumber(day7DoneAt: number, now: number): number {
  return 7 + Math.max(0, Math.round((dateOnly(now) - dateOnly(day7DoneAt)) / DAY));
}

export const weekNumber = (programDay: number) => Math.ceil(programDay / 7);

export interface OngoingInput {
  day7DoneAt?: number;
  now: number;
  /** Slip times. A slip after Day 7 opens the decision chain. */
  slipsAt: readonly number[];
  /** Sleep reset was started (also from the 3-bad-nights message). */
  sleepResetStarted: boolean;
}

/** The exercises open in Tools. They stay open once shown. Urge surfing is always there after Day 7. */
export function unlockedOngoing(input: OngoingInput): OngoingId[] {
  if (input.day7DoneAt === undefined) return input.sleepResetStarted ? ['sleep-reset'] : [];
  const day = programDayNumber(input.day7DoneAt, input.now);
  const slipped = input.slipsAt.some((t) => t >= input.day7DoneAt!);
  return ONGOING.filter((id) => day >= FIRST_DAY[id] || (id === 'decision-chain' && slipped) || (id === 'sleep-reset' && input.sleepResetStarted));
}

export const LOOK_BACK_WEEKS = [4, 8, 12] as const;

/** Home card "This week": a slip in the last 7 days gives the decision chain first; look back in weeks 4, 8 and 12. */
export function thisWeekExercise(input: OngoingInput & { lookBackWeeksDone: readonly number[] }): OngoingId | null {
  if (input.day7DoneAt === undefined) return null;
  const day = programDayNumber(input.day7DoneAt, input.now);
  const week = weekNumber(day);
  if (week > 12) return null;
  if (input.slipsAt.some((t) => t >= input.day7DoneAt! && input.now - t < 7 * DAY)) return 'decision-chain';
  if ((LOOK_BACK_WEEKS as readonly number[]).includes(week) && !input.lookBackWeeksDone.includes(week)) return 'look-back';
  const scheduled = ONGOING.filter((id) => id !== 'look-back' && FIRST_DAY[id] <= day);
  return [...scheduled].sort((a, b) => FIRST_DAY[b] - FIRST_DAY[a])[0] ?? null;
}

/** The look-back week for today: 4, 8 or 12 once reached (the latest), else 4 as the first. */
export function lookBackWeek(programDay: number): number {
  const week = weekNumber(programDay);
  return [...LOOK_BACK_WEEKS].reverse().find((w) => week >= w) ?? 4;
}

/* ---------- O1 urge surfing ---------- */

export type UrgeReply = 'talk' | 'lower' | 'same';
/** First match wins: 8 or more on the second try opens "Talk to someone now". */
export function urgeSurfReply(before: number, after: number, secondTry: boolean): UrgeReply {
  if (secondTry && after >= 8) return 'talk';
  return after < before ? 'lower' : 'same';
}

export const wavesRidden = (entries: readonly { before: number; after: number }[]) => entries.filter((e) => e.after < e.before).length;

/* ---------- O4 good things ---------- */

/** Enjoyment of 2 or lower for 2 weeks in a row: every rated item in the last 14 days, with ratings in both weeks. */
export function lowEnjoymentTwoWeeks(items: readonly { at: number; enjoy: number | null }[], now: number): boolean {
  const rated = items.filter((i) => i.enjoy !== null && now - i.at < 14 * DAY && i.at <= now);
  const week1 = rated.filter((i) => now - i.at >= 7 * DAY);
  const week2 = rated.filter((i) => now - i.at < 7 * DAY);
  return week1.length > 0 && week2.length > 0 && rated.every((i) => (i.enjoy ?? 10) <= 2);
}

export function topByScore(items: readonly { title: string; enjoy: number | null; meaning: number | null }[], n = 3): string[] {
  return items
    .filter((i) => i.enjoy !== null || i.meaning !== null)
    .map((i) => ({ title: i.title, score: (i.enjoy ?? 0) + (i.meaning ?? 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((i) => i.title);
}

/* ---------- O7 problem solver ---------- */

/** The coach chat's self-harm word list (lower case). Matching opens the crisis card. */
export const SELF_HARM_WORDS = ['kill myself', 'suicide', 'suicidal', 'end my life', 'end it all', 'hurt myself', 'harm myself', 'self-harm', 'self harm', 'better off dead', 'want to die', 'cut myself', 'overdose'];
export function mentionsSelfHarm(text: string): boolean {
  const t = text.toLowerCase();
  return SELF_HARM_WORDS.some((w) => t.includes(w));
}

export function topOption(options: readonly { text: string; score: number }[]): string | undefined {
  return [...options].filter((o) => o.text.trim()).sort((a, b) => b.score - a.score)[0]?.text;
}

/* ---------- O8 look back ---------- */

export interface Snapshot {
  importance?: number;
  confidence?: number;
  sleep?: number;
  energy?: number;
  mood?: number;
  worry?: number;
  focus?: number;
}

/** "Most lines better": more than half of the compared lines improved (worry is reversed). */
export function mostLinesBetter(before: Snapshot, now: Snapshot): boolean {
  const keys = ['importance', 'confidence', 'sleep', 'energy', 'mood', 'worry', 'focus'] as const;
  let compared = 0;
  let better = 0;
  for (const k of keys) {
    const a = before[k];
    const b = now[k];
    if (a === undefined || b === undefined) continue;
    compared++;
    if (k === 'worry' ? b < a : b > a) better++;
  }
  return compared > 0 && better > compared / 2;
}

/** Shown in week 4, 8 or 12 when mood is 3 or lower, or worry is 7 or higher. */
export const lookBackNeedsDoctor = (mood: number, worry: number) => mood <= 3 || worry >= 7;

/* ---------- Drink diary helpers ---------- */

/** [diary drinks]: drinks logged since Day 0. "More than 30" counts as 31. */
export const diaryDrinks = (entries: readonly { count?: number }[]) => entries.reduce((s, e) => s + (e.count ?? 0), 0);

/** 4.1 extra line shows when there are 3 or more diary logs. */
export const showsDiaryLine = (entries: readonly unknown[]) => entries.length >= 3;

/** The Home diary card shows on Days 0 to 7 until the user logs today. */
export function showsDiaryCard(opts: { programDone: boolean; day0Done: boolean; loggedToday: boolean; redo?: boolean }): boolean {
  return opts.day0Done && !opts.programDone && !opts.loggedToday && !opts.redo;
}

/** The most common answer so far, used to prefill D.3 from Day 4. */
export function mostCommon(values: readonly string[]): string[] {
  const counts = new Map<string, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? [top[0]] : [];
}
