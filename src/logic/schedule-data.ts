/** Reads the app state for the exercise schedule (shared by the Home card and the weekly push). */
import type { AppState } from '@/store/state';

import { idTime, type ScheduleEntry } from './schedule';
import { DAY } from './time';

/** When the user finished the entry's exercise (data-derived: records with timestamps). */
export function finishedAt(s: AppState, e: ScheduleEntry): number[] {
  switch (e.id) {
    case 'good-things': return s.goodThings.map((g) => idTime(g.id));
    case 'firsts': return s.firsts.map((f) => idTime(f.id));
    case 'urge-surf': return s.urgeSurf.map((u) => u.at);
    case 'sleep-reset': return s.sleepReset ? [new Date(`${s.sleepReset.startedAt}T12:00:00`).getTime()] : [];
    case 'thought-check': return s.thoughts.map((t) => t.at);
    case 'event-planner': return s.events.filter((x) => !x.firstId).map((x) => idTime(x.id));
    case 'values-check': return s.values.map((v) => v.at);
    case 'problem-solver': return s.problems.map((p) => idTime(p.id));
    case 'decision-chain': return s.chains.map((c) => c.at);
    case 'look-back': return s.readinessHistory.map((r) => r.at);
    case 'check-28': return s.checkDone?.d28 ? [s.checkDone.d28] : [];
    case 'check-84': return s.checkDone?.d84 ? [s.checkDone.d84] : [];
    case 'relapse-plan': return s.relapsePlan?.at ? [Number(s.relapsePlan.at)] : [];
    default: return [];
  }
}

/** The start of the original run: `stopDate` for users who had already stopped, else the promise or Day 7. Slips do not move it. */
export function originalRunAnchor(s: AppState): number | undefined {
  return s.alreadyStopped && s.stopDate ? new Date(`${s.stopDate}T00:00:00`).getTime() : (s.promise?.signedAt ?? s.program.completedAt[7]);
}

export const freeDaysSince = (anchor: number | undefined, now: number) => (anchor !== undefined ? Math.max(0, Math.floor((now - anchor) / DAY)) : 0);
