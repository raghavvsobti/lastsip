/** State changes used by screens. Each one is a small, named update. */
import { auditScore, type AuditAnswers } from '@/logic/audit';
import { outcomeAsksDate, outcomeCountsAsTalked, type DoctorOutcome } from '@/logic/day7';
import { gad2Score, phq2Score, type BodySign, type SafetyAnswers, type SlipNow, type SuicideAnswer } from '@/logic/safety';
import type { CheckInAnswers } from '@/logic/checkin';
import { redoDays6And7, type ProgramDay } from '@/logic/program';
import { canRepeatThirty, day30DateOf, SLIP_LINE } from '@/logic/promise';
import { applySlip } from '@/logic/streak';
import { localDateKey } from '@/logic/time';

import { getState, setState } from './index';
import { programState, safetyInputOf } from './derived';
import { safetyRecord } from './migrate';
import type { AppState, DiaryRecord, ExerciseData, Numbers, TaskId, TaskStatus } from './state';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** Exercise data updates (content/exercises_v2.md). All of it stays on the device. */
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

/** The stored safety record, recomputed after an escalation. */
function recomputed(s: AppState): Partial<AppState> {
  const input = safetyInputOf(s);
  return input && s.safety ? { safety: { ...safetyRecord(input), legacyDependence: s.safety.legacyDependence } } : {};
}

export const actions = {
  consent() {
    setState({ consentAt: Date.now() });
  },
  saveAudit(answers: AuditAnswers) {
    setState({ audit: { answers, score: auditScore(answers) } });
  },
  /** 0.2n options 1 and 2 ("I stopped..."), then "When was your last drink?". */
  setAlreadyStopped(stopDate: string | undefined) {
    setState(stopDate ? { alreadyStopped: true, stopDate } : { alreadyStopped: undefined, stopDate: undefined });
  },
  /** Old stops skip 0.2 Questions 2 and 3: forget any earlier AUDIT-C answers. */
  clearAudit() {
    setState({ audit: undefined });
  },
  /** 0.3 answers. The route is worked out from them (exercises_integration_v2.md 7.1). */
  saveSafety(answers: SafetyAnswers) {
    setState((s) => {
      const input = safetyInputOf({ ...s, safety: { answers, route: 'safe', checkReasons: [], baby: 'none', babyDependent: false } });
      return {
        safety: safetyRecord(input!),
        sleep: { ...s.sleep, hardWithout: answers.s3 === 'sleptBadly' || undefined },
      };
    });
  },
  /** 0.3b: four answers (PHQ-2 then GAD-2). */
  saveMood(answers: [number, number, number, number]) {
    const phq2 = phq2Score(answers[0], answers[1]);
    setState({ mood: { answers, phq2, gad2: gad2Score(answers[2], answers[3]), score: phq2, suicideAnswer: 'not_asked', recheckFreeDay: 28, at: Date.now() } });
  },
  saveSuicideAnswer(answer: SuicideAnswer) {
    setState((s) => (s.mood ? { mood: { ...s.mood, suicideAnswer: answer } } : {}));
  },
  /** D.1 to D.4 saved. Returns nothing; the rules in logic/safety decide what shows next. */
  logDiary(entry: Omit<DiaryRecord, 'id' | 'loggedAt'>) {
    const now = Date.now();
    setState((s) => ({ diary: [...s.diary, { ...entry, id: String(now), loggedAt: now }].slice(-60) }));
  },
  /** D.5 shown: `withdrawal` for good, and the baby flags are recomputed. */
  escalateDiary() {
    setState((s) => ({ diaryEscalated: true, diaryFlags: { ...s.diaryFlags, d5Shown: true }, ...recomputed({ ...s, diaryEscalated: true }) }));
  },
  markDiaryRule(rule: 'd5b' | 'd6Shown' | 'd7') {
    const now = Date.now();
    setState((s) => ({
      diaryFlags: { ...s.diaryFlags, ...(rule === 'd7' ? { d7LastShownAt: now } : rule === 'd5b' ? { d5bLastShownAt: now } : { d6Shown: true, d6ShownAt: now }) },
    }));
  },
  openCrisisCard() {
    setState((s) => ({ crisisOpenedAt: [...(s.crisisOpenedAt ?? []), Date.now()].slice(-20) }));
  },
  /** 0.4b "Remind me later". Returns the tap count (the second tap opens 0.4b-help). */
  doctorRemindLater(): number {
    const count = (getState().doctor.remindLaterCount ?? 0) + 1;
    setState((s) => ({ doctor: { ...s.doctor, remindLaterAt: Date.now(), remindLaterCount: count } }));
    return count;
  },
  /** 0.4b-plan answer. Options 1 to 3 take a date (null = "I don't know yet"); every date writes `plan.day7Date`. */
  setDoctorPlan(outcome: DoctorOutcome, date?: string | null) {
    const now = Date.now();
    setState((s) => {
      const dated = outcomeAsksDate(outcome);
      const doctorPlan = {
        ...s.doctorPlan,
        outcome,
        date: dated ? (date ?? null) : undefined,
        home: outcome === 'clinic' ? s.doctorPlan.home : undefined,
        homeAt: outcome === 'clinic' ? s.doctorPlan.homeAt : undefined,
        talkedAt: s.doctorPlan.talkedAt ?? (outcomeCountsAsTalked(outcome) ? now : undefined),
        at: now,
      };
      return { doctorPlan, ...(dated && date ? { plan: { ...s.plan, day7Date: date } } : {}) };
    });
  },
  /** Home "Set my stop day" / "Set my clinic day". */
  setDoctorPlanDate(date: string) {
    setState((s) => ({ doctorPlan: { ...s.doctorPlan, date }, plan: { ...s.plan, day7Date: date } }));
  },
  /** Home "I'm home" (0.4b-plan option 2). */
  doctorHome() {
    setState((s) => ({ doctorPlan: { ...s.doctorPlan, home: true, homeAt: Date.now() } }));
  },
  /** 0.6d, 6.5d, 7.1a ("Move Day 7" sets `moved`), Profile. */
  setDay7Date(date: string | null, moved = false) {
    setState((s) => ({ plan: { ...s.plan, day7Date: date, ...(moved ? { day7Moved: true } : {}) } }));
  },
  setEventPlanFlag() {
    setState((s) => ({ plan: { ...s.plan, eventPlanFlag: true } }));
  },
  setLessonTime(time: string) {
    setState((s) => ({ plan: { ...s.plan, lessonTime: time } }));
  },
  setDay7Answer(q: 'q1' | 'q2' | 'q3', yes: boolean) {
    setState((s) => ({ day7Answers: { ...s.day7Answers, [q]: yes } }));
  },
  /** Question 0 (Days 8 to 10, recent stoppers). */
  saveBodyCheck(signs: BodySign[]) {
    const date = localDateKey(Date.now());
    setState((s) => ({ bodyChecks: [...s.bodyChecks.filter((b) => b.date !== date), { date, signs }].slice(-30) }));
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
        : { program: { ...s.program, completedAt: { ...s.program.completedAt, [day]: Date.now() }, stepReached: { ...s.program.stepReached, [day]: 0 }, ...(day === 7 ? { courseFinishedAt: s.program.courseFinishedAt ?? Date.now() } : {}) }, ...(day === 7 ? { slipRedo: false } : {}) },
    );
  },
  /** 7.4 (and 7.4a "Make it 30 days"). `extra` holds the edited lines, the slip plan and the length. */
  signPromise(ownLine: string | undefined, signature: string, extra: { lines?: string[]; slipPlan?: string; length?: 'forever' | '30' } = {}) {
    const now = Date.now();
    setState({
      promise: {
        signedAt: now,
        ownLine: ownLine?.trim() || undefined,
        signature,
        ...(extra.lines ? { lines: extra.lines } : {}),
        ...(extra.slipPlan ? { slipPlan: extra.slipPlan } : {}),
        ...(extra.length ? { length: extra.length } : {}),
        ...(extra.length === '30' ? { day30Date: day30DateOf(now), repeats30: 0 } : {}),
      },
      freeSince: now,
    });
  },
  /** Tools "My promise", "Edit my slip plan": saves `promise.slipPlan` and line 4 of the stored lines. */
  setSlipPlan(text: string) {
    setState((s) => {
      if (!s.promise) return {};
      const lines = s.promise.lines ? s.promise.lines.map((l, i) => (i === SLIP_LINE ? text : l)) : undefined;
      return { promise: { ...s.promise, slipPlan: text, ...(lines ? { lines } : {}) } };
    });
  },
  /** "Your 30 days": "Make it my promise for good". Line 1 becomes "I am a non-drinker from today." */
  makePromiseForever(firstLine: string) {
    setState((s) => (s.promise ? { promise: { ...s.promise, length: 'forever', day30Date: undefined, lines: s.promise.lines ? s.promise.lines.map((l, i) => (i === 0 ? firstLine : l)) : undefined } } : {}));
  },
  /** "Your 30 days": "Another 30 days" (two repeats at most). */
  repeatThirtyDays() {
    setState((s) => (s.promise && canRepeatThirty(s.promise.repeats30) ? { promise: { ...s.promise, day30Date: day30DateOf(Date.now()), repeats30: (s.promise.repeats30 ?? 0) + 1 } } : {}));
  },
  /** 0.6e "Save my numbers": the first set of health numbers. Empty fields are left out. */
  saveHealth(h: { bp1?: string; ggt1?: number; date1?: string }) {
    setState((s) => ({ health: { ...s.health, ...(h.bp1 ? { bp1: h.bp1 } : { bp1: undefined }), ggt1: h.ggt1, date1: h.date1 } }));
  },
  /** 0.6e "Remind me to book": the push goes out next day, 2 hours after wake-up time. */
  remindToBook(at: number) {
    setState((s) => ({ health: { ...s.health, remindBookAt: at } }));
  },
  /** Home "Move your Day 7?" > "Keep it". */
  keepDay7(date: string) {
    setState((s) => ({ plan: { ...s.plan, keepDay7For: date } }));
  },
  /** 7.3b: places poured away, given away or taken count as cleared (7.7b shows only what is left). */
  pourAway(places: { id: string; label: string; cleared: boolean }[], done: boolean, noneAtHome: boolean) {
    const today = localDateKey(Date.now());
    setState((s) => {
      const existing = s.homePlaces?.places ?? [];
      const merged = [...existing];
      for (const p of places) {
        const i = merged.findIndex((x) => x.id === p.id);
        if (i >= 0) {
          if (p.cleared) merged[i] = { ...merged[i], cleared: true, clearedAt: today };
        } else {
          merged.push({ id: p.id, label: p.label, cleared: p.cleared, clearedAt: p.cleared ? today : null });
        }
      }
      const base = s.homePlaces ?? { places: [], todayPlace: '', newRoute: '', shoppingList: [] };
      const cleared = merged.filter((p) => p.cleared).map((p) => p.id);
      return {
        homePlaces: { ...base, places: merged },
        pourAway: { at: Date.now(), done, noneAtHome },
        ...(s.plan24 ? { plan24: { ...s.plan24, cleared: [...new Set([...s.plan24.cleared, ...cleared])] } } : {}),
      };
    });
  },
  logCheckIn(a: CheckInAnswers) {
    const date = localDateKey(Date.now());
    setState((s) => ({ checkIns: [...s.checkIns.filter((c) => c.date !== date), { ...a, date }].slice(-60) }));
  },
  /** Check-in Question 5 (optional, up to 140 characters). */
  addGoodThingDaily(text: string) {
    const t = text.trim().slice(0, 140);
    if (!t) return;
    setState((s) => ({ goodThingsDaily: [...s.goodThingsDaily, { text: t, at: Date.now() }].slice(-200) }));
  },
  /** Frequency screens (Day 31, after Day 90) and "Tap here to keep them daily". */
  setCheckinFrequency(frequency: 'daily' | 'three' | 'weekly' | 'monthly', stage?: 'd31' | 'd91') {
    setState(() => ({ checkinFrequency: frequency, ...(stage ? { checkinStage: stage } : {}), checkinDailyUntil: undefined }));
  },
  setCheckinDailyUntil(until: number | undefined) {
    setState({ checkinDailyUntil: until });
  },
  logSlip(amount: number) {
    const now = Date.now();
    setState((s) => ({
      ...applySlip({ freeSince: s.freeSince ?? now, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays }, now),
      slips: [...s.slips, { at: now, amount, causes: [] }],
    }));
  },
  /** Slip 2b. `moved` = the A-8 rule moved the user to `withdrawal` (never reversed). */
  setSlipRightNow(rightNow: SlipNow, moved: boolean) {
    setState((s) => ({
      slips: s.slips.map((slip, i) => (i === s.slips.length - 1 ? { ...slip, rightNow, movedToWithdrawal: moved } : slip)),
      ...(moved ? { slipEscalated: true, ...recomputed({ ...s, slipEscalated: true }) } : {}),
    }));
  },
  /** Slip 2c. */
  setSlipFeeling(feeling: 'okay' | 'low' | 'crisis') {
    const now = Date.now();
    setState((s) => ({
      slips: s.slips.map((slip, i) => (i === s.slips.length - 1 ? { ...slip, feeling } : slip)),
      ...(feeling === 'low' ? { slipLowAt: [...s.slipLowAt, now].slice(-20) } : {}),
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
  /** Slip 1 opened (`slip.lastAt`). */
  setSlipLastAt(at = Date.now()) {
    setState({ slipLastAt: at });
  },
  /** The slip check stopped at the crisis card: Home offers to resume at Slip 3 the next day. */
  setSlipResume(at: number | undefined) {
    setState({ slipResumeAt: at });
  },
  /** Slip 3b. */
  saveKindWords(text: string) {
    setState({ slipKindWords: text.trim().slice(0, 280), slipKindWordsAt: Date.now() });
  },
  /** Slip 4b. */
  saveSlipPlan24(plan: NonNullable<AppState['slipPlan24']>) {
    setState({ slipPlan24: plan });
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
  /** SOS opened: remember when, so the next open can tell a quiet patch from daily use. */
  noteSosOpened() {
    setState({ lastSosAt: Date.now() });
  },
  bumpScriptPlays() {
    setState((s) => ({ scriptPlays: s.scriptPlays + 1 }));
  },
};
