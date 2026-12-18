/** Progress tab after a slip and Block 6 "Good things this week". */
import { DAY } from './time';

/** The last 7 days of `goodThingsDaily[]`, newest first, at most 7 lines. */
export function goodThingsWeek(entries: readonly { text: string; at: number }[], now: number): { at: number; text: string }[] {
  return entries
    .filter((e) => e.text.trim() && e.at <= now && now - e.at < 7 * DAY)
    .sort((a, b) => b.at - a.at)
    .slice(0, 7);
}

/** Block 6 hides when the user never filled in Question 5 and is past Day 30 (program day). */
export const showsGoodThingsBlock = (entries: readonly unknown[], programDay: number | undefined) => entries.length > 0 || (programDay !== undefined && programDay <= 30);

/** The big number: total free days for 30 days after a slip, else this run's days. */
export function progressBigNumber(i: { daysFree: number; totalFreeDays: number; inSlipWindow: boolean }): { value: number; slip: boolean } {
  return i.inSlipWindow ? { value: i.totalFreeDays, slip: true } : { value: i.daysFree, slip: false };
}
