/**
 * The week-by-week schedule of the ongoing exercises after Day 7 (content/exercises_v2.md,
 * "Ongoing exercises"), and the one card "This week: [exercise name]" Home shows each day.
 * "Day N" is a program day (Day 8 = first day after Day 7). Entries marked `free` count free days
 * since the last drink instead. Never two exercise cards on one day: the later one moves to the next day.
 */
import { DAY } from './time';
import type { OngoingId } from './exercises';

export interface ScheduleEntry {
  key: string;
  id: OngoingId | 'check-28' | 'check-84';
  /** A program day, or free days since the last drink. */
  when: { program: number } | { free: number };
  /** Opens the first chip ("I've proved I'm in control. One is fine.") in Thought check. */
  preselect?: boolean;
  minutes: number;
}

export const SCHEDULE: readonly ScheduleEntry[] = [
  { key: 'good-things', id: 'good-things', when: { program: 8 }, minutes: 7 },
  { key: 'firsts', id: 'firsts', when: { program: 9 }, minutes: 5 },
  { key: 'urge-surf', id: 'urge-surf', when: { program: 10 }, minutes: 6 },
  { key: 'sleep-reset', id: 'sleep-reset', when: { program: 11 }, minutes: 5 },
  { key: 'thought-check', id: 'thought-check', when: { program: 15 }, minutes: 6 },
  { key: 'event-planner', id: 'event-planner', when: { program: 21 }, minutes: 6 },
  { key: 'check-28', id: 'check-28', when: { free: 28 }, minutes: 8 },
  { key: 'values-check', id: 'values-check', when: { program: 42 }, minutes: 4 },
  { key: 'problem-solver', id: 'problem-solver', when: { program: 49 }, minutes: 8 },
  { key: 'look-back-2', id: 'look-back', when: { program: 56 }, minutes: 5 },
  { key: 'decision-chain', id: 'decision-chain', when: { program: 63 }, minutes: 7 },
  { key: 'thought-check-60', id: 'thought-check', when: { free: 60 }, preselect: true, minutes: 6 },
  { key: 'firsts-2', id: 'firsts', when: { program: 77 }, minutes: 5 },
  { key: 'check-84', id: 'check-84', when: { free: 84 }, minutes: 7 },
  { key: 'relapse-plan', id: 'relapse-plan', when: { free: 90 }, minutes: 5 },
];

/** An entry stays on Home for 7 days after it is due. */
export const ENTRY_WINDOW_DAYS = 7;

export interface ScheduleInput {
  now: number;
  /** Program day today (8 = the day after Day 7), or undefined before Day 7 is done. */
  programDay: number | undefined;
  /** Whole days since the last drink, in the original run (Day 28 and Day 84 checks, which a slip does not move). */
  freeFromFirstRun: number;
  /** Whole days free in the current run (the 60-day thought check). */
  freeCurrentRun: number;
  /** Times the user finished each entry's exercise: a record at or after the entry's due date counts. */
  doneAt: (entry: ScheduleEntry) => number[];
  /** When the entry was due, by key (epoch ms). */
  dueAt: (entry: ScheduleEntry) => number | undefined;
  /** Slip times after Day 7, and the times a decision chain was finished. */
  slipsAt: readonly number[];
  chainsAt: readonly number[];
  /** Any exercise finished today. */
  exerciseDoneToday: boolean;
}

const dayStart = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};

/** Due date of an entry in epoch ms (start of its day). */
export function entryDueAt(entry: ScheduleEntry, ctx: { now: number; programDay: number | undefined; freeFromFirstRun: number; freeCurrentRun: number }): number | undefined {
  if (ctx.programDay === undefined) return undefined;
  const today = dayStart(ctx.now);
  if ('program' in entry.when) return ctx.programDay >= entry.when.program ? today - (ctx.programDay - entry.when.program) * DAY : undefined;
  const free = entry.key === 'thought-check-60' ? ctx.freeCurrentRun : ctx.freeFromFirstRun;
  return free >= entry.when.free ? today - (free - entry.when.free) * DAY : undefined;
}

/** The exercise Home offers today, or null. A slip in the last 7 days puts the decision chain first. */
export function scheduledExercise(i: ScheduleInput): ScheduleEntry | { key: string; id: 'decision-chain'; minutes: number; slip: true } | null {
  if (i.programDay === undefined || i.exerciseDoneToday) return null;
  const recentSlip = i.slipsAt.filter((t) => i.now - t < 7 * DAY && t <= i.now).sort((a, b) => b - a)[0];
  if (recentSlip !== undefined && !i.chainsAt.some((t) => t >= recentSlip)) return { key: 'decision-chain-slip', id: 'decision-chain', minutes: 7, slip: true };
  for (const e of SCHEDULE) {
    const due = i.dueAt(e);
    if (due === undefined) continue;
    if (i.now - due >= ENTRY_WINDOW_DAYS * DAY) continue;
    if (i.doneAt(e).some((t) => t >= due)) continue;
    return e;
  }
  return null;
}

/** Exercise finish times from the stored data, by exercise id. `idTime` reads the time a record id was made. */
export const idTime = (id: string): number => {
  const n = parseInt(id.slice(0, 8), 36);
  return Number.isFinite(n) ? n : 0;
};
