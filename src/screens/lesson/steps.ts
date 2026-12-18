/**
 * The steps of each program day, in order. `type` drives the lesson list label
 * ("Video", "Read card", ...) and `minutes` the "about [minutes] min" estimate.
 * Screen types that have no label of their own in the approved copy map to the
 * closest one (see docs/CONTENT.md, "Lesson list labels").
 */
import { showsTaskCheck } from '@/logic/exercises';
import type { ProgramDay } from '@/logic/program';
import { skipsDiary, type PregnancyFlag } from '@/logic/safety';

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
  | 'diary'
  | 'importance'
  | 'diarySetup'
  | 'readyCheck'
  | 'taskCheck'
  | 'triggerMap'
  | 'beliefTest'
  | 'bodyPeople'
  | 'alcoholFreeHome'
  | 'ifThen'
  | 'firstEvening'
  | 'day0Words'
  | 'plan24'
  | 'doctorCard';

export type StepType =
  | 'video' | 'read' | 'quiz' | 'writeIn' | 'facts' | 'complete' | 'diary'
  // Exercise step types named in exercises_integration.md.
  | 'slider' | 'chips' | 'rank' | 'timer' | 'checklist' | 'planner' | 'guide';

/** Exercise steps the user may skip ("Skipped. Do it later."), open until Day 7 ends. */
export const SKIPPABLE: readonly StepKind[] = ['readyCheck', 'triggerMap', 'beliefTest', 'bodyPeople', 'alcoholFreeHome', 'ifThen', 'firstEvening', 'plan24'];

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
    { id: '0.5b', kind: 'importance', type: 'slider', minutes: 1 },
    { id: '0.6', kind: 'numbers', type: 'writeIn', minutes: 3 },
    { id: '0.6b', kind: 'contact', type: 'writeIn', minutes: 2 },
    { id: '0.6c', kind: 'diarySetup', type: 'read', minutes: 1 },
    { id: '0.7', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  1: [
    { id: '0.5d', kind: 'readyCheck', type: 'slider', minutes: 2 },
    { id: '1.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '1.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '1.1', kind: 'video', type: 'video', minutes: 3, ref: 'trap' },
    { id: '1.2', kind: 'triggers', type: 'writeIn', minutes: 2 },
    { id: '1.3', kind: 'cards', type: 'read', minutes: 2, ref: 'liar' },
    { id: '1.3b', kind: 'triggerMap', type: 'rank', minutes: 5 },
    { id: '1.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  2: [
    { id: '2.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '2.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '2.1', kind: 'myths', type: 'quiz', minutes: 4 },
    { id: '2.2', kind: 'video', type: 'video', minutes: 3, ref: 'gives' },
    { id: '2.2b', kind: 'beliefTest', type: 'chips', minutes: 6 },
    { id: '2.3', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  3: [
    { id: '3.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '3.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '3.1', kind: 'video', type: 'video', minutes: 5, ref: 'body' },
    { id: '3.2', kind: 'facts', type: 'facts', minutes: 2 },
    { id: '3.3', kind: 'worry', type: 'writeIn', minutes: 2 },
    { id: '3.3b', kind: 'bodyPeople', type: 'slider', minutes: 7 },
    { id: '3.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  4: [
    { id: '4.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '4.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '4.1', kind: 'calculator', type: 'facts', minutes: 3 },
    { id: '4.2', kind: 'goal', type: 'writeIn', minutes: 2 },
    { id: '4.3', kind: 'video', type: 'video', minutes: 2, ref: 'mornings' },
    { id: '4.3b', kind: 'alcoholFreeHome', type: 'checklist', minutes: 5 },
    { id: '4.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  5: [
    { id: '5.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '5.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '5.1', kind: 'cards', type: 'read', minutes: 2, ref: 'push' },
    { id: '5.2', kind: 'sayNo', type: 'read', minutes: 3 },
    { id: '5.3', kind: 'situations', type: 'quiz', minutes: 3 },
    { id: '5.3b', kind: 'ifThen', type: 'planner', minutes: 7 },
    { id: '5.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  6: [
    { id: '6.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '6.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '6.1', kind: 'video', type: 'video', minutes: 3, ref: 'wave' },
    { id: '6.2', kind: 'breathing', type: 'read', minutes: 2 },
    { id: '6.3', kind: 'cards', type: 'read', minutes: 2, ref: 'sleep' },
    { id: '6.3b', kind: 'firstEvening', type: 'planner', minutes: 7 },
    { id: '6.4', kind: 'record', type: 'writeIn', minutes: 4 },
    { id: '6.5', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  7: [
    { id: '7.0d', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '7.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '7.0', kind: 'beforeStart', type: 'quiz', minutes: 2 },
    { id: '7.1', kind: 'getReady', type: 'read', minutes: 1 },
    { id: '7.2', kind: 'reasons', type: 'read', minutes: 2 },
    { id: '7.2b', kind: 'day0Words', type: 'read', minutes: 1 },
    { id: '7.3', kind: 'video', type: 'video', minutes: 4, ref: 'lastSip' },
    { id: '7.4', kind: 'promise', type: 'writeIn', minutes: 3 },
    { id: '7.5', kind: 'video', type: 'video', minutes: 2, ref: 'yourScript' },
    { id: '7.6', kind: 'celebration', type: 'complete', minutes: 1 },
    { id: '7.7', kind: 'staySafe', type: 'read', minutes: 2 },
    { id: '7.7b', kind: 'plan24', type: 'checklist', minutes: 5 },
    { id: '7.7c', kind: 'doctorCard', type: 'read', minutes: 1 },
    { id: '7.8', kind: 'tonight', type: 'read', minutes: 1 },
  ],
};

/** What decides the optional steps: a redo after a slip, the pregnancy flags, and 7.2b's two fields. */
export interface StepContext {
  redo?: boolean;
  pregnancy?: PregnancyFlag;
  /** 7.2b hides when both the importance reason and the top gain are empty. */
  hasDay0Words?: boolean;
}

/**
 * The steps to run today. A redo of Day 6 or Day 7 after a slip skips the drink diary and
 * "Yesterday's task": the daily check-in covers drinking on those days.
 */
export function activeSteps(day: ProgramDay, ctx: StepContext | boolean = {}): Step[] {
  const c: StepContext = typeof ctx === 'boolean' ? { redo: ctx } : ctx;
  return DAYS[day].filter((st) => {
    if (st.kind === 'diary') return !skipsDiary(day, c.redo);
    if (st.kind === 'taskCheck') return showsTaskCheck(day, { redo: c.redo, pregnancy: c.pregnancy });
    if (st.kind === 'day0Words') return Boolean(c.hasDay0Words);
    return true;
  });
}

/** The step context from the stored state. */
export function stepContext(s: { slipRedo?: boolean; readiness: { importanceReason?: string }; gains?: { top: string } }, pregnancy?: PregnancyFlag): StepContext {
  return { redo: s.slipRedo, pregnancy, hasDay0Words: Boolean(s.readiness.importanceReason?.trim() || s.gains?.top?.trim()) };
}

export const dayMinutes = (day: ProgramDay) => DAYS[day].reduce((s, x) => s + x.minutes, 0);

/** Only resume at a known step. A stale or corrupt index must never skip a safety check. */
export function resumeIndex(day: ProgramDay, saved = 0, ctx: StepContext | boolean = {}): number {
  return Number.isInteger(saved) && saved >= 0 && saved < activeSteps(day, ctx).length ? saved : 0;
}
