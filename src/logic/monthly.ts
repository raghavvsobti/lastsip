/**
 * Monthly cards M4 to M12 (content/full_scripts_v3.md "Monthly cards (months 4 to 12)").
 * One card a month on Home, counted in free days since the last drink in the current run.
 * Each stays on Home for 7 days, then lives in Tools under "Monthly cards". Never two cards in one month.
 */
import { DAY } from './time';

export type MonthlyId = 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10' | 'm11' | 'm12';
export const MONTHLY_DAYS: Readonly<Record<MonthlyId, number>> = { m4: 91, m5: 121, m6: 151, m7: 181, m8: 211, m9: 241, m10: 271, m11: 301, m12: 331 };
export const MONTHLY_IDS = Object.keys(MONTHLY_DAYS) as MonthlyId[];
const MONTH = 30;
export const HOME_DAYS = 7;

export interface MonthlyInput {
  freeDays: number;
  now: number;
  /** When each card first showed. */
  shown: Readonly<Record<string, number>>;
  /** "Show dating tips" (default on). Off skips M5 and shows M6 a month earlier. */
  datingTips?: boolean;
  /** Events, for M9: "Holiday" or "Work trip" within the next 7 days shows M9 early. */
  events?: readonly { type: string; date: string }[];
  today: string;
}

/** The day each card first shows for this user (M6 moves up a month when dating tips are off). */
export function cardDay(id: MonthlyId, datingTips = true): number {
  return id === 'm6' && !datingTips ? MONTHLY_DAYS.m5 : MONTHLY_DAYS[id];
}

const addDaysKey = (key: string, n: number) => {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
};

/** M9 shows early 7 days before a "Holiday" or "Work trip" event. */
export function m9EventSoon(events: MonthlyInput['events'], today: string): boolean {
  const limit = addDaysKey(today, 7);
  return (events ?? []).some((e) => (e.type === 'Holiday' || e.type === 'Work trip') && e.date >= today && e.date <= limit);
}

/** The card that is due to show for the first time today, if any. */
export function newlyDue(i: MonthlyInput): MonthlyId | null {
  if (MONTHLY_IDS.some((id) => i.shown[id] !== undefined && i.now - i.shown[id] < MONTH * DAY)) return null;
  if (i.freeDays >= MONTHLY_DAYS.m4 && !i.shown.m9 && m9EventSoon(i.events, i.today)) return 'm9';
  const current = MONTHLY_IDS.filter((id) => !(id === 'm5' && i.datingTips === false))
    .filter((id) => i.freeDays >= cardDay(id, i.datingTips) && i.freeDays < cardDay(id, i.datingTips) + MONTH)
    .pop();
  return current && !i.shown[current] ? current : null;
}

/** Cards on Home today: the newly due one, plus every card first shown in the last 7 days. */
export function monthlyOnHome(i: MonthlyInput): MonthlyId[] {
  const recent = MONTHLY_IDS.filter((id) => i.shown[id] !== undefined && i.now - i.shown[id] < HOME_DAYS * DAY);
  const due = newlyDue(i);
  return due && !recent.includes(due) ? [...recent, due] : recent;
}

/** Tools "Monthly cards" lists every card that has shown (the row shows once M4 has shown). */
export const monthlyInTools = (shown: Readonly<Record<string, number>>): MonthlyId[] => MONTHLY_IDS.filter((id) => shown[id] !== undefined);
