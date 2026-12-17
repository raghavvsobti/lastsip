/**
 * Program rules for Days 0 to 7.
 *
 * Day opening rule: Day 0 is open from the start. Every later day opens
 * 12 hours after the previous day is done.
 *
 * Day 7 lock: for users sent to 0.4b ("See a doctor first"), Day 7 stays closed
 * until they tap "I have seen a doctor" and then "Yes, I have a plan". While it is
 * closed they see screen 7.0a instead of the lesson.
 *
 * Slip redo: "Redo Day 6 and Day 7" opens Day 6 now; Day 7 opens 12 hours after
 * Day 6 is finished again.
 */
import type { SafetyRoute } from './audit';
import { day7Locked, type PregnancyFlag, type RouteKind } from './safety';
import { HOUR } from './time';

export const DAY_GAP_MS = 12 * HOUR;
export const PROGRAM_DAYS = [0, 1, 2, 3, 4, 5, 6, 7] as const;
export type ProgramDay = (typeof PROGRAM_DAYS)[number];

export interface ProgramState {
  /** When each day was finished (epoch ms). */
  completedAt: Partial<Record<ProgramDay, number>>;
  route?: SafetyRoute;
  /** "I have seen a doctor" then "Yes, I have a plan". */
  doctorPlanConfirmed: boolean;
  /** "I have seen a doctor" was tapped (enough for pregnant_stop_now). */
  doctorSeen?: boolean;
  /** Which 0.4b body applies, and the pregnancy flag. Missing = dependence, no flag (the safest reading). */
  routeKind?: RouteKind;
  pregnancy?: PregnancyFlag;
  /** Set by the slip flow's "Redo Day 6 and Day 7". */
  day6ReopenedAt?: number;
  /**
   * Days opened with the developer shortcut (EXPO_PUBLIC_DEV_TOOLS builds only).
   * They skip the 12-hour rule only. Day 7 stays doctor-locked on the 0.4b path.
   */
  devOpened?: readonly ProgramDay[];
}

export type DayStatus =
  | { kind: 'done'; at: number }
  | { kind: 'open'; since: number }
  | { kind: 'waiting'; opensAt: number }
  | { kind: 'blocked' }
  | { kind: 'doctorLocked' };

export function isDay7Locked(state: Pick<ProgramState, 'route' | 'doctorPlanConfirmed' | 'doctorSeen' | 'routeKind' | 'pregnancy'>): boolean {
  if (state.route !== 'doctor') return false;
  return day7Locked(state.routeKind ?? 'dependence', state.pregnancy ?? 'none', { seen: Boolean(state.doctorSeen), planConfirmed: state.doctorPlanConfirmed });
}

/** When a day opens, or null if the day before is not done yet. */
export function opensAt(day: ProgramDay, state: ProgramState): number | null {
  if (day === 0) return 0;
  if (day === 6 && state.day6ReopenedAt !== undefined && state.completedAt[6] === undefined) {
    return state.day6ReopenedAt;
  }
  const prev = state.completedAt[(day - 1) as ProgramDay];
  return prev === undefined ? null : prev + DAY_GAP_MS;
}

export function dayStatus(day: ProgramDay, state: ProgramState, now: number): DayStatus {
  const done = state.completedAt[day];
  if (done !== undefined) return { kind: 'done', at: done };
  const dev = state.devOpened?.includes(day) ?? false;
  const at = opensAt(day, state);
  // The developer shortcut skips the 12-hour rule only. It never opens Day 7 for a user
  // on the 0.4b path unless the doctor-plan flag is set too.
  if (day === 7 && isDay7Locked(state) && (at !== null || dev)) return { kind: 'doctorLocked' };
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
  return { ...state, completedAt, day6ReopenedAt: now };
}

/** Time left until a waiting day opens, split for "Day [N] opens in [hours] h [minutes] min". */
export function timeUntil(opens: number, now: number): { hours: number; minutes: number } {
  const ms = Math.max(0, opens - now);
  const totalMinutes = Math.ceil(ms / 60_000);
  return { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
}
