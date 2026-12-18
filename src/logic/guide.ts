/**
 * Guide invite (Day 180) and mentor invite (Day 365). Rules from content/full_scripts_v3.md, "Guide invite":
 * - shows when the current run reaches 180 days, with at least 10 check-ins in the last 60 days;
 * - not if the crisis card opened in the last 90 days;
 * - once more 30 days after "Not now"; a guide who logs a slip is paused for 30 days.
 */
import { DAY, localDateKey } from './time';

export interface InviteState {
  shownAt?: number;
  notNowAt?: number;
  count?: number;
}

export const CHECK_INS_NEEDED = 10;

export function checkInsInLast(dates: readonly string[], now: number, days = 60): number {
  const from = localDateKey(now - days * DAY);
  return new Set(dates.filter((d) => d >= from)).size;
}

export const crisisRecently = (opened: readonly number[] | undefined, now: number) => (opened ?? []).some((t) => now - t < 90 * DAY && t <= now);

/** Whether the guide invite is due on Home today. */
export function guideInviteDue(i: { freeDays: number; checkInDates: readonly string[]; crisisOpenedAt?: readonly number[]; invite?: InviteState; now: number; alreadyGuide: boolean; accepted?: boolean }): boolean {
  if (i.alreadyGuide || i.accepted || i.freeDays < 180) return false;
  if (checkInsInLast(i.checkInDates, i.now) < CHECK_INS_NEEDED) return false;
  if (crisisRecently(i.crisisOpenedAt, i.now)) return false;
  const inv = i.invite;
  if (!inv?.shownAt) return true;
  // After "Not now": once more, 30 days later, then never again.
  if (inv.notNowAt !== undefined && (inv.count ?? 1) < 2) return i.now - inv.notNowAt >= 30 * DAY;
  return false;
}

/** A guide who logs a slip is paused for 30 days (and told so privately). */
export const guidePausedUntil = (slipAt: number) => slipAt + 30 * DAY;

/** The mentor invite: a year free, and the same check-in and crisis rules; once, then once more 30 days after "Not now". */
export function mentorInviteDue(i: { freeDays: number; checkInDates: readonly string[]; crisisOpenedAt?: readonly number[]; invite?: InviteState; now: number; accepted?: boolean }): boolean {
  if (i.accepted || i.freeDays < 365) return false;
  if (checkInsInLast(i.checkInDates, i.now) < CHECK_INS_NEEDED) return false;
  if (crisisRecently(i.crisisOpenedAt, i.now)) return false;
  const inv = i.invite;
  if (!inv?.shownAt) return true;
  if (inv.notNowAt !== undefined && (inv.count ?? 1) < 2) return i.now - inv.notNowAt >= 30 * DAY;
  return false;
}
