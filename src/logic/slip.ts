/**
 * Slip flow rules after Slip 2c (content/full_scripts_v3.md "Slip flow", workstream E).
 * Pure functions only; screens read their results.
 */
import { DAY } from './time';

/** Saved thoughts from Thought check, newest first, no repeats, up to 3 (Slip 3 second question). */
export function slipThoughtChips(thoughts: readonly { thought: string; at: number }[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of [...thoughts].sort((a, b) => b.at - a.at)) {
    const x = t.thought.trim();
    if (x && !seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
    if (out.length === 3) break;
  }
  return out;
}

/** Slip 3 third chip row: the newest problem the user saved in Problem solver (not yet reviewed as done). */
export function slipProblemText(problems: readonly { text: string; review: string | null }[]): string | undefined {
  const open = [...problems].reverse().find((p) => p.text.trim() && p.review !== 'done');
  return open?.text.trim();
}

/** Slip 3b: up to 280 characters. */
export const KIND_WORDS_MAX = 280;

/** Slip header and Progress Block 1: "for 30 days after a slip". */
export function inSlipWindow(slipLastAt: number | undefined, now: number): boolean {
  return slipLastAt !== undefined && now >= slipLastAt && now - slipLastAt < 30 * DAY;
}

/** Slip 4b "Your 24-hour plan" Home card: 24 hours after it was saved. */
export const showsSlipPlan24 = (savedAt: number | undefined, now: number) => savedAt !== undefined && now >= savedAt && now < savedAt + DAY;

/** The slip check stopped at the crisis card: Home shows the resume card from the next calendar day. */
export function showsSlipResume(resumeAt: number | undefined, now: number): boolean {
  if (resumeAt === undefined) return false;
  const day = (t: number) => new Date(new Date(t).getFullYear(), new Date(t).getMonth(), new Date(t).getDate()).getTime();
  return day(now) > day(resumeAt);
}

/** Slip 4b shows the "doctor's advice comes first" line when a doctor message showed in this slip. */
export function slipDoctorMessageShown(amountIndex: number | undefined, rightNowKind: 'watch' | 'good' | 'some' | 'doctor' | 'safe' | null): boolean {
  return amountIndex === 2 || rightNowKind === 'doctor';
}

/** The Slip 5 line from "My plan if things go wrong" (O11). */
export function slipPlanLine(plan: Record<string, string> | undefined, template: string): string | undefined {
  const person = plan?.who?.trim();
  const twoDays = plan?.twoDays?.trim();
  if (!person || !twoDays) return undefined;
  return template.replace('[person]', person).replace('[field 2]', twoDays);
}

/** Total free days badges (users with a slip): 100 and 365 free days in total, current run included. */
export const TOTAL_BADGE_DAYS = [100, 365] as const;
export function earnedTotalBadges(total: number, hasSlipped: boolean): number[] {
  return hasSlipped ? TOTAL_BADGE_DAYS.filter((d) => total >= d) : [];
}
