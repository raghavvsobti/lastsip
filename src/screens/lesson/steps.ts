/**
 * The steps of each program day, in order. `type` drives the lesson list label
 * ("Video", "Read card", ...) and `minutes` the "about [minutes] min" estimate.
 * Screen types that have no label of their own in the approved copy map to the
 * closest one (see docs/CONTENT.md, "Lesson list labels").
 */
import { currentRegion } from '@/config/countries';
import { featureOn } from '@/config/features';
import { showsDay7DatePicker, type DoctorPlan } from '@/logic/day7';
import { showsTaskCheck } from '@/logic/exercises';
import { showsNormsCard } from '@/logic/norms';
import type { ProgramDay } from '@/logic/program';
import { showsMedicineHelps } from '@/logic/scale';
import { skipsDiary, type PregnancyFlag, type Route } from '@/logic/safety';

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
  | 'doctorCard'
  // Version 3 lesson screens, Days 2 to 6 (workstream C).
  | 'scaleDay2'
  | 'tryWords'
  | 'whyAsk'
  | 'giveUp'
  | 'firstWeeks'
  | 'medicineHelps'
  // Version 3 hooks: built by other engineers (docs/V3_HANDOFF.md). Hidden until HOOK_STEPS marks them built.
  | 'auditResult'
  | 'normsCard'
  | 'pickDay7'
  | 'healthNumbers'
  | 'confirmDay7'
  // Day 7 additions (engineer D): 7.1a Quick check and 7.3b Pour it away.
  | 'quickCheck'
  | 'pourAway';

/**
 * Version 3 screens that other engineers build. Each stays out of the lesson until its
 * component is registered in lesson/index.tsx and its flag here is set to true.
 */
export const HOOK_STEPS: Record<'auditResult' | 'normsCard' | 'pickDay7' | 'healthNumbers' | 'confirmDay7', boolean> = {
  auditResult: true, // 0.2r Your result
  normsCard: true, // 0.6r Your week in numbers (still hidden by feature.normsCard, default off)
  pickDay7: true, // 0.6d Pick your Day 7
  healthNumbers: true, // 0.6e Two numbers worth knowing
  confirmDay7: true, // 6.5d Your Day 7
};

export type StepType =
  | 'video' | 'read' | 'quiz' | 'writeIn' | 'facts' | 'complete' | 'diary'
  // Exercise step types named in exercises_integration_v2.md.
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
    { id: '0.2r', kind: 'auditResult', type: 'read', minutes: 1 },
    { id: '0.3', kind: 'safety', type: 'quiz', minutes: 3 },
    { id: '0.3b', kind: 'mood', type: 'quiz', minutes: 1 },
    { id: '0.4', kind: 'result', type: 'read', minutes: 2 },
    { id: '0.5', kind: 'why', type: 'writeIn', minutes: 3 },
    { id: '0.5b', kind: 'importance', type: 'slider', minutes: 1 },
    { id: '0.6', kind: 'numbers', type: 'writeIn', minutes: 3 },
    { id: '0.6r', kind: 'normsCard', type: 'read', minutes: 1 },
    { id: '0.6d', kind: 'pickDay7', type: 'writeIn', minutes: 1 },
    { id: '0.6e', kind: 'healthNumbers', type: 'writeIn', minutes: 1 },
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
    { id: '2.2a', kind: 'scaleDay2', type: 'quiz', minutes: 1 },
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
    { id: '3.4a', kind: 'tryWords', type: 'slider', minutes: 1 },
    { id: '3.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  4: [
    { id: '4.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '4.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '4.1', kind: 'calculator', type: 'facts', minutes: 3 },
    { id: '4.2', kind: 'goal', type: 'writeIn', minutes: 2 },
    { id: '4.3', kind: 'video', type: 'video', minutes: 2, ref: 'mornings' },
    { id: '4.3b', kind: 'alcoholFreeHome', type: 'checklist', minutes: 5 },
    { id: '4.4a', kind: 'tryWords', type: 'slider', minutes: 1 },
    { id: '4.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  5: [
    { id: '5.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '5.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '5.0c', kind: 'video', type: 'video', minutes: 3, ref: 'firstNo' },
    { id: '5.1', kind: 'cards', type: 'read', minutes: 2, ref: 'push' },
    { id: '5.2', kind: 'sayNo', type: 'read', minutes: 3 },
    { id: '5.2b', kind: 'whyAsk', type: 'read', minutes: 2 },
    { id: '5.3', kind: 'situations', type: 'quiz', minutes: 3 },
    { id: '5.3b', kind: 'ifThen', type: 'planner', minutes: 7 },
    { id: '5.4a', kind: 'tryWords', type: 'slider', minutes: 1 },
    { id: '5.4', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  6: [
    { id: '6.0', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '6.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '6.0a', kind: 'giveUp', type: 'read', minutes: 2 },
    { id: '6.1', kind: 'video', type: 'video', minutes: 3, ref: 'wave' },
    { id: '6.2', kind: 'breathing', type: 'read', minutes: 2 },
    { id: '6.3', kind: 'cards', type: 'read', minutes: 2, ref: 'sleep' },
    { id: '6.3b', kind: 'firstEvening', type: 'planner', minutes: 7 },
    { id: '6.3e', kind: 'firstWeeks', type: 'read', minutes: 2 },
    { id: '6.3f', kind: 'medicineHelps', type: 'read', minutes: 1 },
    { id: '6.4', kind: 'record', type: 'writeIn', minutes: 4 },
    { id: '6.5a', kind: 'tryWords', type: 'slider', minutes: 1 },
    { id: '6.5d', kind: 'confirmDay7', type: 'writeIn', minutes: 1 },
    { id: '6.5', kind: 'complete', type: 'complete', minutes: 1 },
  ],
  7: [
    { id: '7.0d', kind: 'diary', type: 'diary', minutes: 1 },
    { id: '7.0b', kind: 'taskCheck', type: 'quiz', minutes: 1 },
    { id: '7.0', kind: 'beforeStart', type: 'quiz', minutes: 2 },
    { id: '7.1a', kind: 'quickCheck', type: 'quiz', minutes: 1 },
    { id: '7.1', kind: 'getReady', type: 'read', minutes: 1 },
    { id: '7.2', kind: 'reasons', type: 'read', minutes: 2 },
    { id: '7.2b', kind: 'day0Words', type: 'read', minutes: 1 },
    { id: '7.3', kind: 'video', type: 'video', minutes: 4, ref: 'lastSip' },
    { id: '7.3b', kind: 'pourAway', type: 'checklist', minutes: 3 },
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
  route?: Route;
  alreadyStopped?: boolean;
  /** `already_stopped` 8 or more days ago (0.2r hidden). */
  oldStop?: boolean;
  doctorPlan?: DoctorPlan;
  /**
   * 0.6r only: the AUDIT-C score is 3 or more, the percentile is 67 or more and (in the UAE) a source exists.
   * Missing = not checked (tests); `stepContext` sets it from the stored answers.
   */
  normsOk?: boolean;
  /** Hook overrides for tests; defaults to HOOK_STEPS. */
  hooks?: Partial<typeof HOOK_STEPS>;
  /** 6.3f shows for AUDIT-C 5 or more, route `withdrawal` or `medicine`, or a user who saw D.5. */
  medicineHelps?: boolean;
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
    if (st.kind === 'taskCheck') return showsTaskCheck(day, { redo: c.redo, pregnancy: c.pregnancy, stopped: c.alreadyStopped });
    if (st.kind === 'day0Words') return Boolean(c.hasDay0Words);
    // 6.3e and 6.3f show once on Day 6 (a redo after a slip skips them; they stay in Tools). 6.3f is for higher-risk users.
    if (st.kind === 'firstWeeks') return !c.redo;
    if (st.kind === 'medicineHelps') return !c.redo && Boolean(c.medicineHelps);
    if (st.kind === 'quickCheck') {
      return showsDay7DatePicker({ route: c.route ?? 'safe', baby: c.pregnancy ?? 'none', alreadyStopped: c.alreadyStopped, redo: c.redo, doctorPlan: c.doctorPlan }, '7.1a');
    }
    if (st.kind in HOOK_STEPS) {
      const built = { ...HOOK_STEPS, ...c.hooks }[st.kind as keyof typeof HOOK_STEPS];
      if (!built) return false;
      const d7 = { route: c.route ?? 'safe', baby: c.pregnancy ?? 'none', alreadyStopped: c.alreadyStopped, redo: c.redo, doctorPlan: c.doctorPlan } as const;
      if (st.kind === 'auditResult') return !c.oldStop;
      if (st.kind === 'normsCard') return featureOn('normsCard') && !c.alreadyStopped && c.normsOk !== false;
      if (st.kind === 'pickDay7') return showsDay7DatePicker(d7, '0.6d');
      if (st.kind === 'confirmDay7') return showsDay7DatePicker(d7, '6.5d');
      return true;
    }
    return true;
  });
}

/** The step context from the stored state. */
export function stepContext(
  s: {
    slipRedo?: boolean;
    readiness: { importanceReason?: string };
    gains?: { top: string };
    alreadyStopped?: boolean;
    doctorPlan?: DoctorPlan;
    audit?: { score: number };
    diaryFlags?: { d5Shown?: boolean };
    numbers?: { drinksPerWeek: number };
  },
  pregnancy?: PregnancyFlag,
  extra: { route?: Route; oldStop?: boolean } = {},
): StepContext {
  return {
    redo: s.slipRedo,
    pregnancy,
    route: extra.route,
    alreadyStopped: s.alreadyStopped,
    oldStop: extra.oldStop,
    doctorPlan: s.doctorPlan,
    normsOk: s.audit && s.numbers ? showsNormsCard({ flagOn: true, auditScore: s.audit.score, alreadyStopped: s.alreadyStopped, drinksPerWeek: s.numbers.drinksPerWeek, country: currentRegion().code }) : undefined,
    hasDay0Words: Boolean(s.readiness.importanceReason?.trim() || s.gains?.top?.trim()),
    medicineHelps: showsMedicineHelps({ auditScore: s.audit?.score, route: extra.route, d5Shown: s.diaryFlags?.d5Shown }),
  };
}

export const dayMinutes = (day: ProgramDay) => DAYS[day].reduce((s, x) => s + x.minutes, 0);

/** Only resume at a known step. A stale or corrupt index must never skip a safety check. */
export function resumeIndex(day: ProgramDay, saved = 0, ctx: StepContext | boolean = {}): number {
  return Number.isInteger(saved) && saved >= 0 && saved < activeSteps(day, ctx).length ? saved : 0;
}
