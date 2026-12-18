/**
 * 0.6e "Two numbers worth knowing": the blood pressure lines and the "Remind me to book"
 * push time. Pure, tested. The app never reads a GGT number as good or bad.
 */
import type { BabyFlag, Route } from './safety';
import { atClock, HOUR, parseClock } from './time';

export type BpLevel = 'none' | 'high' | 'urgent';

/** "140/90" or "140 / 90" to [top, bottom]. Null when either number is missing or not a number. */
export function parseBp(bp: string | undefined): [number, number] | null {
  const m = /^\s*(\d{2,3})\s*\/\s*(\d{2,3})\s*$/.exec(bp ?? '');
  return m ? [Number(m[1]), Number(m[2])] : null;
}

export const formatBp = (top: string, bottom: string) => `${top.trim()}/${bottom.trim()}`;

/** 180/120 or higher is urgent. 140/90 or higher (and below that) is high. Either number at or over the line counts. */
export function bpLevel(bp: string | undefined): BpLevel {
  const p = parseBp(bp);
  if (!p) return 'none';
  const [top, bottom] = p;
  if (top >= 180 || bottom >= 120) return 'urgent';
  if (top >= 140 || bottom >= 90) return 'high';
  return 'none';
}

/** The top line on 0.6e: pregnancy flags first (their midwife checks it), then the doctor routes. */
export function healthTopLine(route: Route | undefined, baby: BabyFlag | undefined): 'pregnant' | 'doctor' | null {
  if (baby === 'pregnant_stop_now' || baby === 'pregnant_dependent') return 'pregnant';
  if (route === 'withdrawal' || route === 'medicine') return 'doctor';
  return null;
}

/** "Next day, 2 hours after [wake-up time]." Missing wake-up time reads as 07:00. */
export function bookReminderAt(now: number, wakeTime: string | undefined): number {
  const wake = parseClock(wakeTime) ?? 7 * 60;
  return atClock(now, wake, 1) + 2 * HOUR;
}

export const hasHealthNumbers = (h: { bp1?: string; ggt1?: number } | undefined) => Boolean(h && (h.bp1 || h.ggt1 !== undefined));
