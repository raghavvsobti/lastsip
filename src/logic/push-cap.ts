/**
 * The push cap (content/full_scripts_v3.md "Cap and priority" and "Timing"):
 * - at most 2 scheduled pushes a day, from Day 0, safety pushes included;
 * - safety pushes always send (two safety pushes on one day both send);
 * - not counted: a message from a real person and a reminder for a call the user booked;
 * - no push between bedtime and wake-up time, at least 3 hours between two pushes;
 * - a milestone alert waits for the next free slot, up to 2 days;
 * - health wins and milestone alerts never send on the day of a slip follow-up;
 * - a push which loses its place becomes a Home card for the day (`lost`).
 * Pushes registered by other workstreams join by id: an id this file does not know is "everything else".
 */
import type { PlannedNotification } from './notify-plan';
import { DAY, HOUR } from './time';

export const PUSH_CAP = 2;
export const PUSH_GAP = 3 * HOUR;
/** Milestone alerts wait up to 2 days for a free slot. */
export const MILESTONE_WAIT_DAYS = 2;

/** Safety pushes: the doctor reminder, the 0.4c Day 3 push, the recent-stop body check and the Days 8 to 10 body checks. */
export const isSafety = (id: string) => /^(doctor-|safety-)/.test(id);
/** Pushes the cap does not count: real people (buddy, coach, guide) and a booked call. */
export const isUncounted = (id: string) => /^(coach-|buddy-|guide-|call-)/.test(id);
export const isMilestone = (id: string) => /^milestone-/.test(id);
const isWin = (id: string) => /^win-/.test(id);
const isSlipFollow = (id: string) => /^slip-/.test(id);

/** 1 is the highest. Days 0 to 7 and from Day 8 each have their own list; an unknown id is "everything else". */
export function priorityOf(id: string, afterDay7: boolean): number {
  if (isSafety(id)) return 1;
  if (!afterDay7) {
    if (/^lesson-/.test(id)) return 2;
    if (id === 'day-before-7') return 3;
    if (id === 'health-book') return 4;
    return 5;
  }
  if (isSlipFollow(id)) return 2;
  if (/^(event-|first-)/.test(id)) return 3;
  if (/^(trigger-|eveningm-)/.test(id)) return 4;
  if (/^(checkin-|missed-checkin)/.test(id)) return 5;
  if (/^weekend-/.test(id)) return 6;
  if (isMilestone(id)) return 7;
  if (/^(monthly-|exercise-|check-28|thought-|week2)/.test(id)) return 8;
  if (isWin(id)) return 9;
  if (/^(morning-|goodmorning-)/.test(id)) return 10;
  return 11;
}

const minuteOfDay = (t: number) => new Date(t).getHours() * 60 + new Date(t).getMinutes();
const dayKey = (t: number) => {
  const d = new Date(t);
  return d.getFullYear() * 10_000 + (d.getMonth() + 1) * 100 + d.getDate();
};

/** Between bedtime and wake-up time (bed after midnight counts too). */
export function inQuietHours(at: number, wake: number | null, bed: number | null): boolean {
  if (wake === null || bed === null) return false;
  const m = minuteOfDay(at);
  return bed > wake ? m >= bed || m < wake : m >= bed && m < wake;
}

export interface CapResult {
  sent: PlannedNotification[];
  /** Pushes that lost their place (cap, spacing, quiet hours or slip day): Home cards for their day. */
  lost: PlannedNotification[];
}

interface Slot {
  n: PlannedNotification;
  /** Days of waiting left (milestone alerts). */
  wait: number;
}

export function applyCap(list: readonly PlannedNotification[], o: { wake: number | null; bed: number | null; day7DoneAt?: number }): CapResult {
  const byDay = new Map<number, Slot[]>();
  const push = (s: Slot) => {
    const k = dayKey(s.n.at);
    byDay.set(k, [...(byDay.get(k) ?? []), s]);
  };
  for (const n of list) push({ n, wait: isMilestone(n.id) ? MILESTONE_WAIT_DAYS : 0 });

  const sent: PlannedNotification[] = [];
  const lost: PlannedNotification[] = [];
  const counted: number[] = [];
  const slipDays = new Set<number>();
  // Process days in order; a deferred milestone joins a later day.
  for (let guard = 0; byDay.size && guard < 400; guard++) {
    const k = Math.min(...byDay.keys());
    const day = byDay.get(k)!;
    byDay.delete(k);
    const after = (n: PlannedNotification) => o.day7DoneAt !== undefined && n.at >= o.day7DoneAt;
    const ordered = [...day].sort((a, b) => priorityOf(a.n.id, after(a.n)) - priorityOf(b.n.id, after(b.n)) || a.n.at - b.n.at);
    let used = 0;
    for (const s of ordered) {
      const { n } = s;
      const safety = isSafety(n.id);
      const free = isUncounted(n.id);
      if (safety || free) {
        sent.push(n);
        if (!free) {
          used++;
          counted.push(n.at);
        }
        continue;
      }
      const blockedBySlip = (isWin(n.id) || isMilestone(n.id)) && slipDays.has(k);
      const ok = !blockedBySlip && used < PUSH_CAP && !inQuietHours(n.at, o.wake, o.bed) && counted.every((t) => Math.abs(t - n.at) >= PUSH_GAP);
      if (ok) {
        sent.push(n);
        used++;
        counted.push(n.at);
        if (isSlipFollow(n.id)) slipDays.add(k);
        continue;
      }
      if (s.wait > 0) push({ n: { ...n, at: n.at + DAY }, wait: s.wait - 1 });
      else lost.push(n);
    }
  }
  const byAt = (a: PlannedNotification, b: PlannedNotification) => a.at - b.at;
  return { sent: sent.sort(byAt), lost: lost.sort(byAt) };
}
