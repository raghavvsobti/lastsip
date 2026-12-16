/**
 * Alcohol-free counters. The counter starts when the Day 7 promise is signed
 * ("Signed on [date] at [time]. Your counter starts now."). A slip restarts it
 * ("Days free: 0") but the days already free stay in the total
 * ("Total free days so far: [total free days]").
 */
import { DAY, HOUR } from './time';

export interface StreakState {
  /** Start of the current alcohol-free run (epoch ms). Undefined before Day 7. */
  freeSince?: number;
  /** Whole free days from earlier runs, before the last slip. */
  bankedFreeDays: number;
  /** Longest run reached so far, in whole days. Health wins stay reached after a slip. */
  bestStreakDays: number;
}

export function daysFree(s: Pick<StreakState, 'freeSince'>, now: number): number {
  if (s.freeSince === undefined) return 0;
  return Math.max(0, Math.floor((now - s.freeSince) / DAY));
}

export function hoursFree(s: Pick<StreakState, 'freeSince'>, now: number): number {
  if (s.freeSince === undefined) return 0;
  return Math.max(0, Math.floor((now - s.freeSince) / HOUR));
}

export function totalFreeDays(s: StreakState, now: number): number {
  return s.bankedFreeDays + daysFree(s, now);
}

export function bestStreak(s: StreakState, now: number): number {
  return Math.max(s.bestStreakDays, daysFree(s, now));
}

export function startCounter(s: StreakState, now: number): StreakState {
  return { ...s, freeSince: now };
}

/** Logs a slip at `now`: banks the free days, keeps the best run, restarts the counter. */
export function applySlip(s: StreakState, now: number): StreakState {
  return {
    freeSince: now,
    bankedFreeDays: totalFreeDays(s, now),
    bestStreakDays: bestStreak(s, now),
  };
}
