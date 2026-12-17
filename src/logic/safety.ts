/**
 * Safety routing and rules from the approved copy and exercises_integration.md:
 * the 9 safety questions, the PHQ-2 mood score, the two pregnancy flags, the
 * Day 7 lock, the no-drink Day 7 and the drink-diary safety rules D.5 to D.7.
 * Pure functions only, so every path is covered by Jest.
 */
import { auditScore, TEN_OR_MORE_INDEX, type AuditAnswers } from './audit';

export const SAFETY_QUESTIONS = 9;
/** Safety question numbers (1-based) that make the body depend on alcohol. */
export const DEPENDENCE_QUESTIONS = [1, 2, 3, 4, 5] as const;
export const Q_PREGNANT = 7;
export const Q_MEDICINE = 8;
export const Q_OTHER_DRUGS = 9;

/** 0.4a, or 0.4b with the dependence body, or 0.4b with the "other routes" body (questions 6 to 9 only). */
export type RouteKind = 'safe' | 'dependence' | 'other';
export type PregnancyFlag = 'none' | 'pregnant_stop_now' | 'pregnant_dependent';

export interface SafetyInput {
  audit: AuditAnswers;
  /** Nine yes/no answers, true = Yes. */
  answers: readonly boolean[];
  /** True once D.5 has shown (it never reverses). */
  diaryEscalated?: boolean;
}

function check(answers: readonly boolean[]) {
  if (answers.length !== SAFETY_QUESTIONS) throw new RangeError(`Expected ${SAFETY_QUESTIONS} safety answers, got ${answers.length}`);
}

/** Dependence routes: questions 1 to 5, AUDIT-C of 8 or more, "10 or more" drinks a day, or D.5. */
export function isDependence({ audit, answers, diaryEscalated }: SafetyInput): boolean {
  check(answers);
  return (
    DEPENDENCE_QUESTIONS.some((q) => answers[q - 1]) ||
    auditScore(audit) >= 8 ||
    audit[1] === TEN_OR_MORE_INDEX ||
    Boolean(diaryEscalated)
  );
}

export function routeKind(input: SafetyInput): RouteKind {
  if (isDependence(input)) return 'dependence';
  return input.answers.some(Boolean) ? 'other' : 'safe';
}

/** `safety.route` as stored: dependence, or other (questions 6 to 9 only). 0.4a users have none. */
export function pregnancyFlag(input: SafetyInput): PregnancyFlag {
  check(input.answers);
  if (!input.answers[Q_PREGNANT - 1]) return 'none';
  return isDependence(input) ? 'pregnant_dependent' : 'pregnant_stop_now';
}

export const showsMedicineLine = (answers: readonly boolean[]) => Boolean(answers[Q_MEDICINE - 1]);
export const showsOtherDrugsLine = (answers: readonly boolean[]) => Boolean(answers[Q_OTHER_DRUGS - 1]);

/* ---------- PHQ-2 (screen 0.3b) ---------- */

export type PhqAnswer = 0 | 1 | 2 | 3;

/** Each answer is its option index: Not at all 0, On some days 1, More than half the days 2, Nearly every day 3. */
export function phq2Score(a: number, b: number): number {
  for (const x of [a, b]) if (!Number.isInteger(x) || x < 0 || x > 3) throw new RangeError(`PHQ-2 answer out of range: ${x}`);
  return a + b;
}

/** A total of 3 or more shows the mood card. It never changes the 0.4a or 0.4b route. */
export const showsMoodCard = (a: number, b: number) => phq2Score(a, b) >= 3;

/* ---------- Day 7 ---------- */

export interface DoctorState {
  seen: boolean;
  planConfirmed: boolean;
}

/**
 * Day 7 stays closed for users sent to 0.4b until they have seen a doctor and
 * have a plan. pregnant_stop_now only needs "I have seen a doctor".
 */
export function day7Locked(route: RouteKind | undefined, flag: PregnancyFlag, doctor: DoctorState): boolean {
  if (!route || route === 'safe') return false;
  if (flag === 'pregnant_stop_now') return !doctor.seen && !doctor.planConfirmed;
  return !doctor.planConfirmed;
}

/** Day 7 always uses the no-drink version for the pregnancy flags, on a redo after a slip, and when the user chose it. */
export function noDrinkDay7(opts: { flag: PregnancyFlag; redo?: boolean; chosenNoDrink?: boolean }): boolean {
  return opts.flag !== 'none' || Boolean(opts.redo) || Boolean(opts.chosenNoDrink);
}

/** "Do it with a drink" and the Day 6 "One drink only bought for Day 7" item are hidden in these cases. */
export const hidesDrinkOption = noDrinkDay7;

/** Redo days skip the drink diary and "Yesterday's task": the daily check-in covers drinking. */
export function skipsDiary(day: number, redo?: boolean): boolean {
  return Boolean(redo) && (day === 6 || day === 7);
}

/* ---------- Drink diary rules D.5 to D.7 ---------- */

export interface DiaryEntry {
  loggedAt: number;
  drank: boolean;
  count?: number;
  moodMorning?: number;
  morningFlags?: readonly string[];
}

/** D.5 (safety check): shakes, a morning drink, or 10 or more drinks. Shows once; it sets route = dependence. */
export function d5Triggered(entry: DiaryEntry): boolean {
  if (!entry.drank && !entry.morningFlags?.length) return false;
  const flags = entry.morningFlags ?? [];
  return flags.includes('shakes') || flags.includes('morning_drink') || (entry.count ?? 0) >= 10;
}

/** D.6 (drinking more before Day 7): from Day 4, drinks since Day 0 above 1.5 times the user's normal. */
export function d6Triggered(opts: { day: number; diaryDrinks: number; drinksPerWeek: number; daysSinceDay0: number }): boolean {
  if (opts.day < 4) return false;
  return opts.diaryDrinks > 1.5 * ((opts.drinksPerWeek * opts.daysSinceDay0) / 7);
}

/** D.7 (mood check): morning mood of 2 or lower on two entries in a row. */
export function d7Triggered(entries: readonly DiaryEntry[]): boolean {
  const [prev, last] = entries.slice(-2);
  return Boolean(prev && last && (prev.moodMorning ?? 10) <= 2 && (last.moodMorning ?? 10) <= 2);
}

export const D7_REPEAT_MS = 7 * 24 * 3600e3;
/** D.7 repeats no more than once every 7 days. */
export function d7Allowed(lastShownAt: number | undefined, now: number): boolean {
  return lastShownAt === undefined || now - lastShownAt >= D7_REPEAT_MS;
}

/** The first matching D.4 reply, in the order of the copy. */
export type DiaryNext = 'D5' | 'D6' | 'D7' | 'gap' | 'saved';
export function diaryNext(opts: {
  entries: readonly DiaryEntry[];
  day: number;
  drinksPerWeek: number;
  daysSinceDay0: number;
  d5Shown?: boolean;
  d6Shown?: boolean;
  d7LastShownAt?: number;
  now: number;
  moodBefore?: number;
}): DiaryNext {
  const last = opts.entries[opts.entries.length - 1];
  if (!last) return 'saved';
  if (!opts.d5Shown && d5Triggered(last)) return 'D5';
  const diaryDrinks = opts.entries.reduce((s, e) => s + (e.count ?? 0), 0);
  if (!opts.d6Shown && d6Triggered({ day: opts.day, diaryDrinks, drinksPerWeek: opts.drinksPerWeek, daysSinceDay0: opts.daysSinceDay0 })) return 'D6';
  if (d7Triggered(opts.entries) && d7Allowed(opts.d7LastShownAt, opts.now)) return 'D7';
  if (opts.moodBefore !== undefined && last.moodMorning !== undefined && last.moodMorning < opts.moodBefore) return 'gap';
  return 'saved';
}

/**
 * Applies D.5: the route becomes dependence and a pregnant_stop_now user moves to
 * pregnant_dependent. Never reversed automatically.
 */
export function escalate(input: SafetyInput): SafetyInput & { diaryEscalated: true } {
  return { ...input, diaryEscalated: true };
}

/** Safety rule 5: no exercise before Day 7 may ask the user to drink less (D.6 only asks to go back to normal). */
export const COUNTS_AS_CUT_DOWN_PROMPT = /\b(drink less|cut down|cut back|fewer drinks)\b/i;
