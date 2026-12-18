/** State changes used by screens. Each one is a small, named update. */
import { auditScore, safetyRoute, type AuditAnswers } from '@/logic/audit';
import { phq2Score } from '@/logic/safety';
import type { CheckInAnswers } from '@/logic/checkin';
import { redoDays6And7, type ProgramDay } from '@/logic/program';
import { applySlip } from '@/logic/streak';
import { localDateKey } from '@/logic/time';

import { getState, setState } from './index';
import { programState } from './derived';
import type { AppState, DiaryRecord, ExerciseData, Numbers, TaskId, TaskStatus } from './state';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** Exercise data updates (content/exercises.md). All of it stays on the device. */
export const exercise = {
  patch(update: Partial<ExerciseData> | ((s: AppState) => Partial<ExerciseData>)) {
    setState(update);
  },
  saveReadiness(patch: Partial<ExerciseData['readiness']>) {
    setState((s) => ({ readiness: { ...s.readiness, ...patch, ratedAt: Date.now() } }));
  },
  answerTask(day: number, id: TaskId, status: TaskStatus, carriedToToday = false) {
    setState((s) => ({ tasks: { ...s.tasks, [day]: { id, status, answeredAt: Date.now(), carriedToToday } } }));
  },
  logUrgeWait(before: number, after: number) {
    setState((s) => ({ urgeWait: [...s.urgeWait, { before, after, at: Date.now() }].slice(-50) }));
  },
  addBodyCheck(snap: Omit<ExerciseData['bodyCheck'][number], 'at'>) {
    setState((s) => ({ bodyCheck: [...s.bodyCheck, { ...snap, at: localDateKey(Date.now()) }] }));
  },
  addPlans(plans: Omit<ExerciseData['plans'][number], 'id'>[], replaceKind?: 'trigger' | 'worry') {
    setState((s) => ({ plans: [...s.plans.filter((p) => p.kind !== replaceKind), ...plans.map((p) => ({ ...p, id: uid() }))] }));
  },
  addEvents(events: Omit<ExerciseData['events'][number], 'id'>[]) {
    const ids = events.map(() => uid());
    setState((s) => ({ events: [...s.events, ...events.map((e, i) => ({ ...e, id: ids[i] }))].slice(-60) }));
    return ids;
  },
  updateEvent(id: string, patch: Partial<ExerciseData['events'][number]>) {
    setState((s) => ({ events: s.events.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
  },
  logUrgeSurf(before: number, after: number, mode: 'real' | 'memory') {
    setState((s) => ({ urgeSurf: [...s.urgeSurf, { before, after, mode, at: Date.now() }].slice(-200) }));
  },
  logSleep(entry: Omit<ExerciseData['sleepLog'][number], 'date'>) {
    const date = localDateKey(Date.now());
    setState((s) => ({ sleepLog: [...s.sleepLog.filter((l) => l.date !== date), { ...entry, date }].slice(-60) }));
  },
  addThought(t: Omit<ExerciseData['thoughts'][number], 'at'>) {
    setState((s) => ({ thoughts: [...s.thoughts, { ...t, at: Date.now() }].slice(-50) }));
  },
  addGoodThings(items: Omit<ExerciseData['goodThings'][number], 'id' | 'enjoy' | 'meaning' | 'done'>[]) {
    setState((s) => ({ goodThings: [...s.goodThings, ...items.map((i) => ({ ...i, id: uid(), enjoy: null, meaning: null, done: false }))].slice(-60) }));
  },
  reviewGoodThing(id: string, enjoy: number | null, meaning: number | null, done: boolean) {
    setState((s) => ({ goodThings: s.goodThings.map((g) => (g.id === id ? { ...g, enjoy, meaning, done, reviewed: true } : g)) }));
  },
  addChain(chain: Omit<ExerciseData['chains'][number], 'at'>, planText: { ifText: string; thenText: string }) {
    setState((s) => ({
      chains: [...s.chains, { ...chain, at: Date.now() }].slice(-30),
      plans: [...s.plans, { id: uid(), kind: 'chain' as const, ifText: planText.ifText, thenChips: [], thenText: planText.thenText, triggerId: null }],
    }));
  },
  addProblem(p: Omit<ExerciseData['problems'][number], 'id' | 'review'>) {
    setState((s) => ({ problems: [...s.problems, { ...p, id: uid(), review: null }].slice(-30) }));
  },
  updateProblem(id: string, patch: Partial<ExerciseData['problems'][number]>) {
    setState((s) => ({ problems: s.problems.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));
  },
  skip(stepId: string) {
    setState((s) => ({ skipped: [...new Set([...s.skipped, stepId])] }));
  },
  unskip(stepId: string) {
    setState((s) => ({ skipped: s.skipped.filter((x) => x !== stepId) }));
  },
  doctorCard(patch: Partial<ExerciseData['doctorCard']>) {
    setState((s) => ({ doctorCard: { ...s.doctorCard, ...patch } }));
  },
};

export const actions = {
  consent() {
    setState({ consentAt: Date.now() });
  },
  saveAudit(answers: AuditAnswers) {
    setState({ audit: { answers, score: auditScore(answers) } });
  },
  saveSafety(safety: boolean[]) {
    const audit = getState().audit;
    if (!audit) throw new Error('AUDIT-C answers are missing');
    setState({ safety, route: safetyRoute(audit.answers, safety) });
  },
  saveMood(a: number, b: number) {
    setState({ mood: { answers: [a, b], score: phq2Score(a, b), at: Date.now() } });
  },
  /** D.1 to D.4 saved. Returns nothing; the rules in logic/safety decide what shows next. */
  logDiary(entry: Omit<DiaryRecord, 'id' | 'loggedAt'>) {
    const now = Date.now();
    setState((s) => ({ diary: [...s.diary, { ...entry, id: String(now), loggedAt: now }].slice(-60) }));
  },
  /** D.5 shown: dependence for good, and the flags are recomputed from the answers. */
  escalateDiary() {
    setState((s) => ({ diaryEscalated: true, diaryFlags: { ...s.diaryFlags, d5Shown: true } }));
  },
  markDiaryRule(rule: 'd6Shown' | 'd7') {
    setState((s) => ({ diaryFlags: { ...s.diaryFlags, ...(rule === 'd7' ? { d7LastShownAt: Date.now() } : { d6Shown: true }) } }));
  },
  openCrisisCard() {
    setState((s) => ({ crisisOpenedAt: [...(s.crisisOpenedAt ?? []), Date.now()].slice(-20) }));
  },
  doctorSeen() {
    setState((s) => ({ doctor: { ...s.doctor, seenAt: Date.now() } }));
  },
  doctorPlanConfirmed() {
    setState((s) => ({ doctor: { ...s.doctor, seenAt: s.doctor.seenAt ?? Date.now(), planConfirmedAt: Date.now() } }));
  },
  doctorRemindLater() {
    setState((s) => ({ doctor: { ...s.doctor, remindLaterAt: Date.now() } }));
  },
  setReasons(reasons: string[]) {
    setState({ reasons: reasons.map((r) => r.trim()).filter(Boolean).slice(0, 3) });
  },
  setNumbers(numbers: Numbers) {
    setState({ numbers });
  },
  setContact(contact: { name: string; phone: string } | undefined) {
    setState({ contact });
  },
  reachStep(day: ProgramDay, step: number) {
    setState((s) => ({
      program: { ...s.program, stepReached: { ...s.program.stepReached, [day]: Math.max(step, s.program.stepReached[day] ?? 0) } },
    }));
  },
  completeDay(day: ProgramDay) {
    setState((s) =>
      s.program.completedAt[day] !== undefined
        ? {}
        : { program: { ...s.program, completedAt: { ...s.program.completedAt, [day]: Date.now() }, stepReached: { ...s.program.stepReached, [day]: 0 } }, ...(day === 7 ? { slipRedo: false } : {}) },
    );
  },
  signPromise(ownLine: string | undefined, signature: string) {
    const now = Date.now();
    setState({ promise: { signedAt: now, ownLine: ownLine?.trim() || undefined, signature }, freeSince: now });
  },
  logCheckIn(a: CheckInAnswers) {
    const date = localDateKey(Date.now());
    setState((s) => ({ checkIns: [...s.checkIns.filter((c) => c.date !== date), { ...a, date }].slice(-60) }));
  },
  logSlip(amount: number) {
    const now = Date.now();
    setState((s) => ({
      ...applySlip({ freeSince: s.freeSince ?? now, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays }, now),
      slips: [...s.slips, { at: now, amount, causes: [] }],
    }));
  },
  updateSlipAmount(amount: number) {
    setState((s) => ({
      slips: s.slips.map((slip, i) => i === s.slips.length - 1 ? { ...slip, amount } : slip),
    }));
  },
  saveSlipCauses(causes: string[], other?: string) {
    setState((s) => {
      const slips = [...s.slips];
      const last = slips[slips.length - 1];
      if (last) slips[slips.length - 1] = { ...last, causes, other };
      const newTriggers = [...causes, ...(other ? [other] : [])];
      // Slip flow screen 3 adds new triggers to the map with source "slip".
      const known = new Set(s.triggerMap.map((t) => t.label));
      const added = newTriggers.filter((t) => !known.has(t)).map((label, i) => ({ id: label, label, strength: 0, rank: s.triggerMap.length + i + 1, when: [], feeling: [], next: [], source: 'slip' as const }));
      return { slips, triggers: [...new Set([...s.triggers, ...newTriggers])], triggerMap: s.triggerMap.length ? [...s.triggerMap, ...added] : s.triggerMap };
    });
  },
  redoDays6And7() {
    setState((s) => {
      const next = redoDays6And7(programState(s), Date.now());
      return { program: { ...s.program, completedAt: next.completedAt, day6ReopenedAt: next.day6ReopenedAt, stepReached: { ...s.program.stepReached, 6: 0, 7: 0 } }, slipRedo: true };
    });
  },
  markMilestoneSeen(day: number) {
    setState((s) => ({ milestonesSeen: [...new Set([...s.milestonesSeen, day])] }));
  },
  bumpScriptPlays() {
    setState((s) => ({ scriptPlays: s.scriptPlays + 1 }));
  },
};
