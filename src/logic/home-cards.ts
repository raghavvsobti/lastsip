/**
 * Home cards after Day 7 (content/full_scripts_v3.md "Home, after Day 7" and the cards under it).
 * Pure rules; the screen reads the results. `done` holds the time each card was closed with
 * "Got it" or "Not now", by card id.
 */
import { DAY } from './time';

export type Done = Readonly<Record<string, number | undefined>>;

const dayStart = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
const dateKey = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const minutesOf = (t: number) => new Date(t).getHours() * 60 + new Date(t).getMinutes();

/** Days 8 and 9: from wake time until "Got it" or midnight. Hidden after a slip on Day 8 or 9. */
export function dayCard(i: { programDay: number | undefined; now: number; wakeMin: number | null; slippedSinceDay7: boolean; done: Done }): 'day8' | 'day9' | null {
  const id = i.programDay === 8 ? 'day8' : i.programDay === 9 ? 'day9' : null;
  if (!id || i.slippedSinceDay7 || i.done[id] !== undefined) return null;
  return minutesOf(i.now) >= (i.wakeMin ?? 7 * 60) ? id : null;
}

/** Day 9 line "Yesterday, you got through your first full day." only if the Day 8 check-in said No to drinking. */
export function day9YesterdayLine(checkIns: readonly { date: string; drank: boolean }[], day8Date: string): boolean {
  const c = checkIns.find((x) => x.date === day8Date);
  return c !== undefined && !c.drank;
}

/** Weekend drinking days from 0.6 (Friday, Saturday, Sunday ticked). "It changes" or no answer: Friday and Saturday. */
export function weekendDays(drinkDays: readonly number[] | 'varies' | undefined): number[] {
  if (!Array.isArray(drinkDays) || !drinkDays.length) return [5, 6];
  const w = drinkDays.filter((d) => d === 5 || d === 6 || d === 0);
  return w.length ? w : [5, 6];
}

/** The first weekend drinking day on or after the day Day 7 was done (local midnight), searching 14 days. */
export function firstWeekendDate(day7DoneAt: number, drinkDays: readonly number[] | 'varies' | undefined): number {
  const days = weekendDays(drinkDays);
  for (let n = 0; n < 14; n++) {
    const t = dayStart(day7DoneAt) + n * DAY;
    if (days.includes(new Date(t).getDay())) return t;
  }
  return dayStart(day7DoneAt) + 7 * DAY;
}

export type FirstWeekend = { kind: 'plan'; date: number } | { kind: 'morning'; date: number } | null;

/**
 * "Your first weekend free": the card from 2 days before the first weekend drinking day until the morning
 * after it, then the morning-after screen from wake time until answered. `answered` = the slider or a reply is saved.
 */
export function firstWeekend(i: { day7DoneAt: number | undefined; drinkDays: readonly number[] | 'varies' | undefined; now: number; wakeMin: number | null; done: Done; answered: boolean }): FirstWeekend {
  if (i.day7DoneAt === undefined) return null;
  const date = firstWeekendDate(i.day7DoneAt, i.drinkDays);
  const today = dayStart(i.now);
  const morning = date + DAY;
  if (today === morning && !i.answered && minutesOf(i.now) >= (i.wakeMin ?? 7 * 60)) return { kind: 'morning', date };
  if (today >= date - 2 * DAY && today <= date && i.done.fw === undefined) return { kind: 'plan', date };
  // Until the morning after: before wake time on that morning, the plan card still shows.
  if (today === morning && minutesOf(i.now) < (i.wakeMin ?? 7 * 60) && i.done.fw === undefined) return { kind: 'plan', date };
  return null;
}

/** W2 "A big wave later is normal": Day 12 to Day 14, once. */
export const showsWeek2 = (programDay: number | undefined, done: Done) => programDay !== undefined && programDay >= 12 && programDay <= 14 && done.w2 === undefined;

/** W3 "Dreamt about drinking?": Day 18 for 3 days (free days), or the morning after the word "dream" in a good thing or a coach chat. Once. */
export function showsDream(i: { freeDays: number; done: Done; dreamWordYesterday: boolean }): boolean {
  if (i.done.w3 !== undefined) return false;
  return (i.freeDays >= 18 && i.freeDays <= 20) || i.dreamWordYesterday;
}

/** True when the check-in good thing or a message the user sent holds "dream" and was written yesterday. */
export function dreamWordYesterday(texts: readonly { text: string; at: number }[], now: number): boolean {
  const y = dayStart(now) - DAY;
  return texts.some((t) => /\bdream/i.test(t.text) && dayStart(t.at) === y);
}

/** Firsts with no date: the first Monday of each month. */
export function showsFirstsNoDate(i: { now: number; undated: number; done: Done }): boolean {
  const d = new Date(i.now);
  return d.getDay() === 1 && d.getDate() <= 7 && i.undated > 0 && i.done[`firsts-${dateKey(i.now).slice(0, 7)}`] === undefined;
}

/** Story card: Day 30 for 3 days, until "Write my story" or "Not now". */
export const showsStory = (freeDays: number, done: Done, sent: boolean) => !sent && freeDays >= 30 && freeDays <= 32 && done.story === undefined;

/** Thought check re-offer at 60 and 180 days after the last drink, on Home for 7 days. */
export function thoughtReoffer(freeDays: number, done: Done): 60 | 180 | null {
  for (const d of [60, 180] as const) if (freeDays >= d && freeDays < d + 7 && done[`thought-${d}`] === undefined) return d;
  return null;
}

/** Missed check-ins card: not more than once a week. */
export const missedCardAllowed = (done: Done, now: number) => done.missed === undefined || now - done.missed >= 7 * DAY;
