/**
 * How often the check-in is planned (content/full_scripts_v3.md "Check-in frequency"):
 * daily to Day 30, 3 a week from Day 31 to Day 90, weekly from Day 91, and back to daily
 * for 14 days after any slip (or after two "Hard" or "Strong" answers in a row). Pure.
 */
import { DAY } from './time';

export type Frequency = 'daily' | 'three' | 'weekly' | 'monthly';

/** Evening priority of a drinking day for choosing check-in days: Friday and Saturday first. */
const PRIORITY = [5, 6, 4, 0, 3, 2, 1];

const sortedDays = (drinkDays: readonly number[] | 'varies' | undefined): number[] =>
  Array.isArray(drinkDays) && drinkDays.length ? [...drinkDays].sort((a, b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b)) : [];

/** The 3 days: the evenings of the top drinking days plus one midweek day. No answer or "It changes": Wednesday, Friday, Saturday. */
export function threeCheckInDays(drinkDays: readonly number[] | 'varies' | undefined): number[] {
  const top = sortedDays(drinkDays);
  if (!top.length) return [3, 5, 6];
  const picked = top.slice(0, 2);
  const midweek = [3, 2, 4, 1].find((d) => !picked.includes(d)) ?? 3;
  return [...new Set([...picked, midweek])].sort((a, b) => a - b).slice(0, 3);
}

/** Weekly day: the top drinking day, else Saturday. */
export function weeklyCheckInDay(drinkDays: readonly number[] | 'varies' | undefined): number {
  return sortedDays(drinkDays)[0] ?? 6;
}

/** Program day (Day 8 = first day after Day 7) phase of the default plan. */
export function defaultFrequency(programDay: number): Frequency {
  return programDay <= 30 ? 'daily' : programDay <= 90 ? 'three' : 'weekly';
}

/** "Hard" or "Strong" twice in a row, newest first in `history` including today. */
export function twoHardInARow(history: readonly { mood: string; cravings: string }[]): boolean {
  const hard = (r: { mood: string; cravings: string } | undefined) => r !== undefined && (r.mood === 'hard' || r.cravings === 'strong');
  return hard(history[history.length - 1]) && hard(history[history.length - 2]);
}

export interface PlanInput {
  programDay: number;
  /** The user's choice at Day 31 or after Day 90 (undefined until they pick). */
  chosen?: Frequency;
  /** The last slip (`slip.lastAt`) and the end of a "back to daily" period after two hard answers. */
  slipLastAt?: number;
  dailyUntil?: number;
  drinkDays?: readonly number[] | 'varies';
  now: number;
}

/** True while check-ins are daily again after a slip or after two hard answers. */
export function backToDaily(i: Pick<PlanInput, 'slipLastAt' | 'dailyUntil' | 'now'>): boolean {
  const afterSlip = i.slipLastAt !== undefined && i.now >= i.slipLastAt && i.now - i.slipLastAt < 14 * DAY;
  return afterSlip || (i.dailyUntil !== undefined && i.now < i.dailyUntil);
}

/** The frequency in force today. */
export function frequencyNow(i: PlanInput): Frequency {
  if (backToDaily(i)) return 'daily';
  if (i.programDay <= 30) return 'daily';
  if (i.chosen) return i.chosen;
  return defaultFrequency(i.programDay);
}

/** Is a check-in planned for today? Other days show "Check in any time." */
export function plannedToday(i: PlanInput, weekday: number): boolean {
  switch (frequencyNow(i)) {
    case 'daily':
      return true;
    case 'three':
      return threeCheckInDays(i.drinkDays).includes(weekday);
    case 'weekly':
      return weeklyCheckInDay(i.drinkDays) === weekday;
    case 'monthly':
      return weekday === weeklyCheckInDay(i.drinkDays) && new Date().getDate() <= 7;
  }
}

/** Which frequency screen shows after this check-in, once: Day 31 (after the reply) or the first check-in after Day 90. */
export function frequencyScreen(i: { programDay: number; chosenAt?: number; stage?: 'd31' | 'd91' }): 'd31' | 'd91' | null {
  if (i.programDay >= 91 && i.stage !== 'd91') return 'd91';
  if (i.programDay >= 31 && i.programDay <= 90 && i.stage === undefined) return 'd31';
  return null;
}

/** "Back to [frequency] check-ins. Tap here to keep them daily." shows while the user's own frequency is paused. */
export function pausedFrequency(i: PlanInput): Frequency | null {
  if (!backToDaily(i)) return null;
  const own = i.chosen ?? defaultFrequency(i.programDay);
  return i.programDay > 30 && own !== 'daily' ? own : null;
}

/**
 * Two planned check-ins in a row missed (before Day 90 the missed card, from Day 90 the O11 card).
 * `planned` lists the planned dates (YYYY-MM-DD) before today, newest first; `done` the dates with a check-in.
 */
export function twoMissedInARow(planned: readonly string[], done: ReadonlySet<string>): boolean {
  return planned.length >= 2 && !done.has(planned[0]) && !done.has(planned[1]);
}

const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Planned check-in dates in the last 14 days before today (newest first), starting after the first check-in window. */
export function recentPlannedDates(i: Omit<PlanInput, 'programDay'> & { programDayAt: (t: number) => number }, from: number): string[] {
  const out: string[] = [];
  for (let n = 1; n <= 14; n++) {
    const t = i.now - n * DAY;
    if (t < from) break;
    const day = new Date(t);
    if (plannedToday({ ...i, programDay: i.programDayAt(t), now: t }, day.getDay())) out.push(dateKey(day));
  }
  return out;
}

/** The words for "[frequency]" in "Back to [frequency] check-ins": the frequency screen's own option text, lower case. */
export function frequencyOptionWord(freq: Frequency, ...optionLists: readonly (readonly string[])[]): string {
  const key = { daily: /every day/i, three: /3 times/i, weekly: /once a week/i, monthly: /once a week/i }[freq];
  const all = optionLists.flat();
  const hit = all.find((o) => key.test(o)) ?? all[0] ?? '';
  return hit.charAt(0).toLowerCase() + hit.slice(1);
}

/**
 * Profile "Check-in" choices parsed from the row's value ("3 times a week / Every day / Once a week (from Day 91) /
 * Once a month (from Day 366)"): "(from Day N)" hides an option before that program day.
 */
export function checkInOptions(value: string, programDay: number): { label: string; freq: Frequency }[] {
  const out: { label: string; freq: Frequency }[] = [];
  for (const part of value.split(' / ')) {
    const from = /\(from Day (\d+)\)/.exec(part);
    const label = part.replace(/\s*\(from Day \d+\)/, '').trim();
    if (from && programDay < Number(from[1])) continue;
    const freq: Frequency = /every day/i.test(label) ? 'daily' : /3 times/i.test(label) ? 'three' : /once a month/i.test(label) ? 'monthly' : 'weekly';
    out.push({ label, freq });
  }
  return out;
}
