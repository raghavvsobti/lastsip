/**
 * Program rules for Days 0 to 7.
 *
 * Day opening rule: Day 0 is open from the start. Every later day opens
 * 12 hours after the previous day is done.
 *
 * Day 7 (version 3, ./day7.ts): opens at 00:00 on `plan.day7Date`, never sooner
 * than 12 hours after Day 6 is done (no date: 12 hours after Day 6). It stays
 * closed for the `withdrawal` and `medicine` routes and `_dependent` baby flags
 * until a 0.4b-plan outcome, and for `pregnant_stop_now` until "I've talked to a
 * doctor". While it is closed the user sees screen 7.0a.
 *
 * Slip redo: "Redo Day 6 and Day 7" opens Day 6 now; Day 7 opens 12 hours after
 * Day 6 is finished again, whatever the date.
 */
import { day7Lock, day7NoDrink, day7Status, type Day7Context, type Day7Lock, type DoctorPlan } from './day7';
import type { BabyFlag, Route } from './safety';
import { HOUR } from './time';

export const DAY_GAP_MS = 12 * HOUR;
export const PROGRAM_DAYS = [0, 1, 2, 3, 4, 5, 6, 7] as const;
export type ProgramDay = (typeof PROGRAM_DAYS)[number];

export interface ProgramState {
  /** When each day was finished (epoch ms). */
  completedAt: Partial<Record<ProgramDay, number>>;
  /** Version 3 route. Missing = not answered yet (read as `safe` for opening rules). */
  route?: Route;
  /** One of the six baby flags (version 3). */
  pregnancy?: BabyFlag;
  alreadyStopped?: boolean;
  liver?: boolean;
  epilepsyCheck?: boolean;
  doctorPlan?: DoctorPlan;
  day7Date?: string | null;
  /** A redo of Day 6 and Day 7 after a slip. */
  redo?: boolean;
  /** Set by the slip flow's "Redo Day 6 and Day 7". */
  day6ReopenedAt?: number;
  /**
   * Days opened with the developer shortcut (EXPO_PUBLIC_DEV_TOOLS builds only).
   * They skip the 12-hour rule and the Day 7 date only. Day 7 locks still apply.
   */
  devOpened?: readonly ProgramDay[];
}

export type DayStatus =
  | { kind: 'done'; at: number }
  | { kind: 'open'; since: number }
  | { kind: 'waiting'; opensAt: number }
  | { kind: 'blocked' }
  | { kind: 'doctorLocked'; lock?: Exclude<Day7Lock, 'none'> };

/** The Day 7 context from the program state. */
export function day7Context(state: ProgramState): Day7Context {
  return {
    route: state.route ?? 'safe',
    baby: state.pregnancy ?? 'none',
    alreadyStopped: state.alreadyStopped,
    liver: state.liver,
    epilepsyCheck: state.epilepsyCheck,
    doctorPlan: state.doctorPlan,
    day7Date: state.day7Date,
    day6DoneAt: state.completedAt[6],
    redo: state.redo,
  };
}

export function isDay7Locked(state: ProgramState): boolean {
  return day7Lock(day7Context(state)) !== 'none';
}

/** Day 7 must use the no-drink version (before the user's own choices on 7.0 and 7.1). */
export const day7ForcedNoDrink = (state: ProgramState) => day7NoDrink(day7Context(state));

/** When a day opens, or null if the day before is not done yet. */
export function opensAt(day: ProgramDay, state: ProgramState): number | null {
  if (day === 0) return 0;
  if (day === 6 && state.day6ReopenedAt !== undefined && state.completedAt[6] === undefined) {
    return state.day6ReopenedAt;
  }
  if (day === 7) {
    const s = day7Status(day7Context(state), Number.POSITIVE_INFINITY);
    return s.kind === 'open' ? s.since : s.kind === 'waiting' ? s.opensAt : state.completedAt[6] === undefined ? null : state.completedAt[6] + DAY_GAP_MS;
  }
  const prev = state.completedAt[(day - 1) as ProgramDay];
  return prev === undefined ? null : prev + DAY_GAP_MS;
}

export function dayStatus(day: ProgramDay, state: ProgramState, now: number): DayStatus {
  const done = state.completedAt[day];
  if (done !== undefined) return { kind: 'done', at: done };
  const dev = state.devOpened?.includes(day) ?? false;
  if (day === 7) {
    const ctx = day7Context(state);
    const lock = day7Lock(ctx);
    // The developer shortcut never opens Day 7 while a lock applies (withdrawal, medicine,
    // a _dependent flag or pregnant_stop_now without the doctor step).
    if (lock !== 'none' && (ctx.day6DoneAt !== undefined || dev)) return { kind: 'doctorLocked', lock };
    if (dev) return { kind: 'open', since: now };
    const s = day7Status(ctx, now);
    if (s.kind === 'locked') return { kind: 'doctorLocked', lock: s.lock };
    return s;
  }
  const at = opensAt(day, state);
  if (dev) return { kind: 'open', since: now };
  if (at === null) return { kind: 'blocked' };
  return at <= now ? { kind: 'open', since: at } : { kind: 'waiting', opensAt: at };
}

/** The first day not done yet, or null when all of Days 0 to 7 are done. */
export function currentDay(state: ProgramState): ProgramDay | null {
  for (const d of PROGRAM_DAYS) if (state.completedAt[d] === undefined) return d;
  return null;
}

export function programComplete(state: ProgramState): boolean {
  return currentDay(state) === null;
}

export function daysDone(state: ProgramState): number {
  return PROGRAM_DAYS.filter((d) => d > 0 && state.completedAt[d] !== undefined).length;
}

/** Applies "Redo Day 6 and Day 7" from the slip flow. Pure: returns a new state. */
export function redoDays6And7(state: ProgramState, now: number): ProgramState {
  const completedAt = { ...state.completedAt };
  delete completedAt[6];
  delete completedAt[7];
  return { ...state, completedAt, day6ReopenedAt: now, redo: true };
}

/** Time left until a waiting day opens, split for "Day [N] opens in [hours] h [minutes] min". */
export function timeUntil(opens: number, now: number): { hours: number; minutes: number } {
  const ms = Math.max(0, opens - now);
  const totalMinutes = Math.ceil(ms / 60_000);
  return { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
}
