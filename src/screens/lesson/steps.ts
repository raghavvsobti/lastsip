/**
 * The steps of each program day, in order. `type` drives the lesson list label
 * ("Video", "Read card", ...) and `minutes` the "about [minutes] min" estimate.
 * Screen types that have no label of their own in the approved copy map to the
 * closest one (see docs/CONTENT.md, "Lesson list labels").
 */
import type { ProgramDay } from '@/logic/program';
import { skipsDiary } from '@/logic/safety';

export type StepKind =
  | 'welcome'
  | 'audit'
  | 'safety'
  | 'mood'
  | 'result'
  | 'why'
  | 'numbers'
  | 'contact'
  | 'video'
  | 'triggers'
  | 'cards'
  | 'myths'
  | 'facts'
  | 'worry'
  | 'calculator'
  | 'goal'
  | 'sayNo'
  | 'situations'
  | 'breathing'
  | 'record'
  | 'complete'
  | 'beforeStart'
  | 'getReady'
  | 'reasons'
  | 'promise'
  | 'celebration'
  | 'staySafe'
  | 'tonight'
  | 'diary';

export type StepType = 'video' | 'read' | 'quiz' | 'writeIn' | 'facts' | 'complete' | 'diary';

export interface Step {
  id: string;
  kind: StepKind;
  type: StepType;
  minutes: number;
  /** Extra key for generic steps (video id, card set). */
  ref?: string;
}

export const DAYS: Record<ProgramDay, Step[]> = {
  0: [
    { id: '0.1', kind: 'welcome', type: 'read', minutes: 1 },
    { id: '0.2', kind: 'audit', type: 'quiz', minutes: 2 },
    { id: '0.3', kind: 'safety', type: 'quiz', minutes: 3 },
    { id: '0.3b', kind: 'mood', type: 'quiz', minutes: 1 },
    { id: '0.4', kind: 'result', type: 'read', minutes: 2 },
    { id: '0.5', kind: 'why', type: 'writeIn', minutes: 3 },
    { id: '0.6', kind: 'numbers', type: 'writeIn', minutes: 3 },
    { id: '0.6b', kind: 'contact', type: 'writeIn', minutes: 2 },
    { id: '0.7', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  1: [
    { id: '1.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '1.1', kind: 'video', type: 'video', minutes: 3, ref: 'trap' },
    { id: '1.2', kind: 'triggers', type: 'writeIn', minutes: 2 },
    { id: '1.3', kind: 'cards', type: 'read', minutes: 2, ref: 'liar' },
    { id: '1.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  2: [
    { id: '2.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '2.1', kind: 'myths', type: 'quiz', minutes: 4 },
    { id: '2.2', kind: 'video', type: 'video', minutes: 3, ref: 'gives' },
    { id: '2.3', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  3: [
    { id: '3.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '3.1', kind: 'video', type: 'video', minutes: 5, ref: 'body' },
    { id: '3.2', kind: 'facts', type: 'facts', minutes: 2 },
    { id: '3.3', kind: 'worry', type: 'writeIn', minutes: 2 },
    { id: '3.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  4: [
    { id: '4.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '4.1', kind: 'calculator', type: 'facts', minutes: 3 },
    { id: '4.2', kind: 'goal', type: 'writeIn', minutes: 2 },
    { id: '4.3', kind: 'video', type: 'video', minutes: 2, ref: 'mornings' },
    { id: '4.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  5: [
    { id: '5.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '5.1', kind: 'cards', type: 'read', minutes: 2, ref: 'push' },
    { id: '5.2', kind: 'sayNo', type: 'read', minutes: 3 },
    { id: '5.3', kind: 'situations', type: 'quiz', minutes: 3 },
    { id: '5.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  6: [
    { id: '6.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '6.1', kind: 'video', type: 'video', minutes: 3, ref: 'wave' },
    { id: '6.2', kind: 'breathing', type: 'read', minutes: 2 },
    { id: '6.3', kind: 'cards', type: 'read', minutes: 2, ref: 'sleep' },
    { id: '6.4', kind: 'record', type: 'writeIn', minutes: 4 },
    { id: '6.5', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  7: [
    { id: '7.0', kind: 'diary', type: 'diary', minutes: 2 },
    { id: '7.0', kind: 'beforeStart', type: 'quiz', minutes: 2 },
    { id: '7.1', kind: 'getReady', type: 'read', minutes: 1 },
    { id: '7.2', kind: 'reasons', type: 'read', minutes: 2 },
    { id: '7.3', kind: 'video', type: 'video', minutes: 4, ref: 'lastSip' },
    { id: '7.4', kind: 'promise', type: 'writeIn', minutes: 3 },
    { id: '7.5', kind: 'video', type: 'video', minutes: 2, ref: 'yourScript' },
    { id: '7.6', kind: 'celebration', type: 'complete', minutes: 1 },
    { id: '7.7', kind: 'staySafe', type: 'read', minutes: 2 },
    { id: '7.8', kind: 'tonight', type: 'read', minutes: 1 },
  ],
};

/**
 * The steps to run today. A redo of Day 6 or Day 7 after a slip skips the drink diary:
 * the daily check-in covers drinking on those days.
 */
export function activeSteps(day: ProgramDay, redo?: boolean): Step[] {
  return DAYS[day].filter((st) => !(st.kind === 'diary' && skipsDiary(day, redo)));
}

export const dayMinutes = (day: ProgramDay) => DAYS[day].reduce((s, x) => s + x.minutes, 0);

/** Only resume at a known step. A stale or corrupt index must never skip a safety check. */
export function resumeIndex(day: ProgramDay, saved = 0, redo?: boolean): number {
  return Number.isInteger(saved) && saved >= 0 && saved < activeSteps(day, redo).length ? saved : 0;
}
