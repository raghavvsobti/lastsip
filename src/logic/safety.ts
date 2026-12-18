/**
 * Safety model, version 3 (content/exercises_integration_v2.md section 7).
 *
 * Inputs: AUDIT-C (A1, A2, total), the safety questions S1 to S9b, the
 * `already_stopped` stop date, and later escalations (D.5 and the slip rule).
 * Outputs: the route (safe, check, withdrawal, medicine), the 0.4 screen, the
 * 0.4c reason lines, the 0.4b top lines, the six baby flags and the
 * "keep drinking" replacement line. Mood (PHQ-2, GAD-2) and the drink-diary
 * rules D.5 to D.7 live here too. Pure functions only, covered by Jest.
 */
import type { AuditAnswers } from './audit';

/* ---------------------------------------------------------------- Inputs */

/** 0.2 Question 1 option indexes. */
export const A1 = { never: 0, monthly: 1, twoToFourMonth: 2, twoToThreeWeek: 3, fourPlusWeek: 4 } as const;
/** 0.2 Question 2 option indexes. */
export const A2 = { oneTwo: 0, threeFour: 1, fiveSix: 2, sevenNine: 3, tenPlus: 4 } as const;

export type Route = 'safe' | 'check' | 'withdrawal' | 'medicine';
export type S3Answer = 'fine' | 'sleptBadly' | 'symptoms' | 'longTime' | 'notAsked';
export const S3_OPTIONS: readonly Exclude<S3Answer, 'notAsked'>[] = ['fine', 'sleptBadly', 'symptoms', 'longTime'];
export type Condition = 'liver' | 'heart' | 'epilepsy' | 'mental';
export const CONDITIONS: readonly Condition[] = ['liver', 'heart', 'epilepsy', 'mental'];
export type BabyTick = 'pregnant' | 'trying' | 'breastfeeding';
export const BABY_TICKS: readonly BabyTick[] = ['pregnant', 'trying', 'breastfeeding'];

/** Stored as `safety.answers`. Missing yes/no answers count as No (not asked). */
export interface SafetyAnswers {
  s1?: boolean;
  s2?: boolean;
  s3: S3Answer;
  s4: boolean;
  s5: boolean;
  s6: Condition[];
  s7: BabyTick[];
  s8: boolean;
  s8b: boolean;
  s9: boolean;
  s9b: boolean | 'notAsked';
}

export const emptyAnswers = (): SafetyAnswers => ({ s3: 'notAsked', s4: false, s5: false, s6: [], s7: [], s8: false, s8b: false, s9: false, s9b: 'notAsked' });

export interface SafetyInput {
  /** AUDIT-C answers. Missing for `already_stopped` users whose last drink was 8 or more days ago. */
  audit?: AuditAnswers;
  answers: SafetyAnswers;
  alreadyStopped?: boolean;
  /** Whole days since `stopDate` (0 = today). */
  stopDaysAgo?: number;
  /** D.5 has shown (never reversed automatically). */
  diaryEscalated?: boolean;
  /** Slip 2b moved the user to `withdrawal`. */
  slipEscalated?: boolean;
  /** Saves from before version 3 on the old `dependence` route keep `withdrawal`. */
  legacyDependence?: boolean;
}

/* ---------------------------------------------------------------- Derived flags */

export interface DerivedFlags {
  mostDays: boolean;
  heavyMostDays: boolean;
  midMostDays: boolean;
  bingeHeavy: boolean;
  withdrawalSigns: boolean;
  epilepsyRisk: boolean;
  recentStop: boolean;
  oldStop: boolean;
  liver: boolean;
}

export function auditTotal(audit: AuditAnswers | undefined): number {
  return audit ? audit[0] + audit[1] + audit[2] : 0;
}

export function derivedFlags(input: SafetyInput): DerivedFlags {
  const { audit, answers: a } = input;
  const stopped = Boolean(input.alreadyStopped);
  const days = input.stopDaysAgo ?? 0;
  const mostDays = audit?.[0] === A1.fourPlusWeek;
  const heavyMostDays = mostDays && (audit?.[1] === A2.sevenNine || audit?.[1] === A2.tenPlus);
  const midMostDays = mostDays && audit?.[1] === A2.fiveSix;
  const bingeHeavy = auditTotal(audit) >= 8 || audit?.[1] === A2.tenPlus;
  const withdrawalSigns = Boolean(a.s1) || Boolean(a.s2) || a.s3 === 'symptoms' || a.s3 === 'longTime' || a.s4 || a.s5;
  const epilepsyRisk = a.s6.includes('epilepsy') && (midMostDays || heavyMostDays);
  return {
    mostDays,
    heavyMostDays,
    midMostDays,
    bingeHeavy,
    withdrawalSigns,
    epilepsyRisk,
    recentStop: stopped && days <= 7,
    oldStop: stopped && days >= 8,
    liver: a.s6.includes('liver'),
  };
}

/* ---------------------------------------------------------------- Routing (7.1) */

/**
 * The route, first match wins. 'none' = 0.2 Question 1 "Never" without `already_stopped`
 * (0.2n, the program does not start). Later escalations (D.5, the slip rule) always
 * move the user to `withdrawal`, even after an old stop (safest reading).
 */
export function routeOf(input: SafetyInput): Route | 'none' {
  const f = derivedFlags(input);
  const a = input.answers;
  if (input.audit?.[0] === A1.never && !input.alreadyStopped) return 'none';
  if (input.diaryEscalated || input.slipEscalated || input.legacyDependence) return 'withdrawal';
  if (!f.oldStop && (f.heavyMostDays || f.withdrawalSigns || f.epilepsyRisk)) return 'withdrawal';
  if (a.s8 || a.s9b === true) return 'medicine';
  if (f.bingeHeavy || f.midMostDays || a.s6.length > 0 || a.s8b || a.s9 || (f.oldStop && (a.s4 || a.s5))) return 'check';
  return 'safe';
}

/** Route for a started program ('none' never reaches the program; read it as `safe`). */
export const routeFor = (input: SafetyInput): Route => {
  const r = routeOf(input);
  return r === 'none' ? 'safe' : r;
};

export type CheckReason = 'binge' | 'midMostDays' | 'liver' | 'heart' | 'epilepsy' | 'pastDetox' | 'mental' | 'moodMed' | 'drugs';

/** 0.4c reason lines that apply, in the order of the copy. */
export function checkReasons(input: SafetyInput): CheckReason[] {
  const f = derivedFlags(input);
  const a = input.answers;
  const out: CheckReason[] = [];
  if (f.bingeHeavy) out.push('binge');
  if (f.midMostDays) out.push('midMostDays');
  if (a.s6.includes('liver')) out.push('liver');
  if (a.s6.includes('heart')) out.push('heart');
  if (a.s6.includes('epilepsy')) out.push('epilepsy');
  if (f.oldStop && (a.s4 || a.s5)) out.push('pastDetox');
  if (a.s6.includes('mental')) out.push('mental');
  if (a.s8b) out.push('moodMed');
  if (a.s9 && a.s9b !== true) out.push('drugs');
  return out;
}

/** 0.4c epilepsy line: the "big drinking sessions" version replaces the plain one for `bingeHeavy`. */
export const epilepsyLine = (input: SafetyInput): 'plain' | 'binge' => (derivedFlags(input).bingeHeavy ? 'binge' : 'plain');

export type RouteScreen = '0.2n' | '0.4a' | '0.4b' | '0.4c' | '0.4d';

export function routeScreen(input: SafetyInput): RouteScreen {
  const route = routeOf(input);
  if (route === 'none') return '0.2n';
  if (route === 'withdrawal') return derivedFlags(input).recentStop ? '0.4d' : '0.4b';
  if (route === 'medicine') return '0.4b';
  if (route === 'check') return '0.4c';
  return '0.4a';
}

/** 0.4b body: A (withdrawal), A with the S4/S5 first paragraph, or B (medicine). Body A wins. */
export function doctorBody(input: SafetyInput): 'A' | 'A_pastFit' | 'B' {
  if (routeOf(input) !== 'withdrawal') return 'B';
  const f = derivedFlags(input);
  const a = input.answers;
  const other = f.heavyMostDays || f.epilepsyRisk || Boolean(a.s1) || Boolean(a.s2) || a.s3 === 'symptoms' || a.s3 === 'longTime' || input.diaryEscalated || input.slipEscalated || input.legacyDependence;
  return (a.s4 || a.s5) && !other ? 'A_pastFit' : 'A';
}

export type TopLine = 's8' | 's9' | 'liverHeart';

/** 0.4b extra lines at the top, in the order of the copy (baby flag lines come from `babyFlag`). */
export function doctorTopLines(input: SafetyInput): TopLine[] {
  const a = input.answers;
  const out: TopLine[] = [];
  if (a.s8) out.push('s8');
  if (a.s9) out.push('s9');
  const route = routeOf(input);
  if ((route === 'withdrawal' || route === 'medicine') && (a.s6.includes('liver') || a.s6.includes('heart'))) out.push('liverHeart');
  return out;
}

/* ---------------------------------------------------------------- Baby flags */

export type Baby = 'none' | 'pregnant' | 'breastfeeding' | 'trying';
export type BabyFlag = 'none' | 'pregnant_stop_now' | 'pregnant_dependent' | 'trying_stop_now' | 'trying_dependent' | 'bf_stop_now' | 'bf_dependent';
/** Kept for older imports: the pregnancy flags are two of the six baby flags. */
export type PregnancyFlag = BabyFlag;

/** One kind, in this order: pregnant, then breastfeeding, then trying. */
export function babyOf(answers: Pick<SafetyAnswers, 's7'>): Baby {
  if (answers.s7.includes('pregnant')) return 'pregnant';
  if (answers.s7.includes('breastfeeding')) return 'breastfeeding';
  if (answers.s7.includes('trying')) return 'trying';
  return 'none';
}

/** `_dependent` = on the `withdrawal` route (D.5 and the slip rule included). */
export function babyFlag(input: SafetyInput): BabyFlag {
  const baby = babyOf(input.answers);
  if (baby === 'none') return 'none';
  const dep = routeFor(input) === 'withdrawal';
  const prefix = baby === 'breastfeeding' ? 'bf' : baby;
  return `${prefix}_${dep ? 'dependent' : 'stop_now'}` as BabyFlag;
}

export const isDependentFlag = (f: BabyFlag) => f.endsWith('_dependent');
export const isPregnant = (f: BabyFlag) => f.startsWith('pregnant');

/**
 * Which line stands in for "keep drinking as normal" (and "have your drink", "do not
 * stop suddenly"...). 'keep' = the original line (withdrawal only, Body A wording).
 * A baby flag wins, then `already_stopped`. Every other route shows no keep-drinking line.
 */
export type KeepDrinkingLine = { kind: 'keep' } | { kind: 'baby'; flag: Exclude<BabyFlag, 'none'> } | { kind: 'stopped' } | { kind: 'stoppedWithdrawal' } | { kind: 'none' };

export function keepDrinkingLine(input: SafetyInput): KeepDrinkingLine {
  const flag = babyFlag(input);
  const route = routeFor(input);
  if (flag !== 'none') return { kind: 'baby', flag };
  if (input.alreadyStopped) return route === 'withdrawal' ? { kind: 'stoppedWithdrawal' } : { kind: 'stopped' };
  return route === 'withdrawal' ? { kind: 'keep' } : { kind: 'none' };
}

/** "Extra line for users sent to 0.4b" (exercises_v2): `withdrawal` only, never `already_stopped`. */
export const showsWithdrawalExtraLines = (input: SafetyInput) => routeFor(input) === 'withdrawal' && !input.alreadyStopped && babyFlag(input) === 'none';

/** Videos (7.4, V-2): first match wins. */
export type VideoVariant = 'noDrink' | 'withdrawal' | 'doctor' | 'default';
export function videoVariant(input: SafetyInput): VideoVariant {
  const flag = babyFlag(input);
  if (flag !== 'none' || input.alreadyStopped) return 'noDrink';
  const route = routeFor(input);
  if (route === 'withdrawal') return 'withdrawal';
  if (route === 'medicine') return 'doctor';
  return 'default';
}

/* ---------------------------------------------------------------- Mood (0.3b) */

export type PhqAnswer = 0 | 1 | 2 | 3;
export type SuicideAnswer = 'yes' | 'no' | 'rather_not' | 'not_asked';

function pair(a: number, b: number): number {
  for (const x of [a, b]) if (!Number.isInteger(x) || x < 0 || x > 3) throw new RangeError(`Mood answer out of range: ${x}`);
  return a + b;
}

/** Questions 1 and 2 (PHQ-2), each answer 0 to 3. */
export const phq2Score = pair;
/** Questions 3 and 4 (GAD-2), each answer 0 to 3. */
export const gad2Score = pair;

/** "One more question" shows when PHQ-2 is 3 or more. */
export const showsSuicideQuestion = (phq2: number) => phq2 >= 3;

/** Mood card parts. The card shows when either list is non-empty. Scores never change the route. */
export function moodCardParts(phq2: number, gad2: number): ('lowMood' | 'worry')[] {
  const parts: ('lowMood' | 'worry')[] = [];
  if (phq2 >= 3) parts.push('lowMood');
  if (gad2 >= 3) parts.push('worry');
  return parts;
}

/** Kept for older call sites: PHQ-2 card rule. */
export const showsMoodCard = (a: number, b: number) => phq2Score(a, b) >= 3;

/* ---------------------------------------------------------------- 0.3 question flow */

export type SafetyQuestionId = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8' | 's8b' | 's9' | 's9b';

/**
 * The questions to ask, in order. S3 shows only for A1 "2 to 3 times a week" or more.
 * `already_stopped` 8 or more days ago skips S1 to S3. S9b shows only after S9 = Yes.
 */
export function safetyQuestions(opts: { a1?: number; oldStop?: boolean; s9?: boolean }): SafetyQuestionId[] {
  const out: SafetyQuestionId[] = [];
  if (!opts.oldStop) {
    out.push('s1', 's2');
    if (opts.a1 !== undefined && opts.a1 >= A1.twoToThreeWeek) out.push('s3');
  }
  out.push('s4', 's5', 's6', 's7', 's8', 's8b', 's9');
  if (opts.s9) out.push('s9b');
  return out;
}

/* ---------------------------------------------------------------- Drink diary D.5 to D.7 */

export interface DiaryEntry {
  loggedAt: number;
  drank: boolean;
  count?: number;
  moodMorning?: number;
  morningFlags?: readonly string[];
}

const WEEK_MS = 7 * 24 * 3600e3;

/**
 * D.5 (safety check): shakes or a morning drink, or 10 or more drinks on 2 or more days in
 * the last 7 days, or 10 or more on one day for a user who drinks 4 or more times a week.
 * Shows once. It moves the user to `withdrawal`.
 */
export function d5Triggered(entries: readonly DiaryEntry[], a1?: number): boolean {
  const last = entries[entries.length - 1];
  if (!last) return false;
  const flags = last.morningFlags ?? [];
  if (flags.includes('shakes') || flags.includes('morning_drink')) return true;
  if ((last.count ?? 0) < 10) return false;
  const big = entries.filter((e) => (e.count ?? 0) >= 10 && last.loggedAt - e.loggedAt < WEEK_MS);
  return big.length >= 2 || a1 === A1.fourPlusWeek;
}

/** D.5b (a big night): 10 or more drinks once with none of the D.5 rules. No route change, at most once a week. */
export function d5bTriggered(entries: readonly DiaryEntry[], a1: number | undefined, lastShownAt: number | undefined, now: number): boolean {
  const last = entries[entries.length - 1];
  if (!last || (last.count ?? 0) < 10 || d5Triggered(entries, a1)) return false;
  return lastShownAt === undefined || now - lastShownAt >= WEEK_MS;
}

/** D.6 (drinking more before Day 7): from Day 4, drinks since Day 0 above 1.5 times the user's normal. */
export function d6Triggered(opts: { day: number; diaryDrinks: number; drinksPerWeek: number; daysSinceDay0: number }): boolean {
  if (opts.day < 4) return false;
  return opts.diaryDrinks > 1.5 * ((opts.drinksPerWeek * opts.daysSinceDay0) / 7);
}

/** D.6 third paragraph: "go back slowly" for `withdrawal`, "keep to your normal amount" for `safe` and `check`, baby lines for baby flags. */
export function d6Paragraph(input: SafetyInput): 'slow' | 'keepNormal' | 'baby' {
  if (babyFlag(input) !== 'none') return 'baby';
  return routeFor(input) === 'withdrawal' ? 'slow' : 'keepNormal';
}

/** D.7 (mood check): morning mood of 2 or lower on two entries in a row. */
export function d7Triggered(entries: readonly DiaryEntry[]): boolean {
  const [prev, last] = entries.slice(-2);
  return Boolean(prev && last && (prev.moodMorning ?? 10) <= 2 && (last.moodMorning ?? 10) <= 2);
}

export const D7_REPEAT_MS = WEEK_MS;
export function d7Allowed(lastShownAt: number | undefined, now: number): boolean {
  return lastShownAt === undefined || now - lastShownAt >= D7_REPEAT_MS;
}

/** The first matching D.4 reply, in the order of the copy. */
export type DiaryNext = 'D5' | 'D5b' | 'D6' | 'D7' | 'gap' | 'saved';
export function diaryNext(opts: {
  entries: readonly DiaryEntry[];
  day: number;
  a1?: number;
  drinksPerWeek: number;
  daysSinceDay0: number;
  d5Shown?: boolean;
  d5bLastShownAt?: number;
  d6Shown?: boolean;
  /** 0.4b-plan option 3 (cut down first) hides D.6. */
  d6Hidden?: boolean;
  d7LastShownAt?: number;
  now: number;
  moodBefore?: number;
}): DiaryNext {
  const last = opts.entries[opts.entries.length - 1];
  if (!last) return 'saved';
  if (!opts.d5Shown && d5Triggered(opts.entries, opts.a1)) return 'D5';
  if (d5bTriggered(opts.entries, opts.a1, opts.d5bLastShownAt, opts.now) && !(opts.d5Shown && d5Triggered(opts.entries, opts.a1))) return 'D5b';
  const diaryDrinks = opts.entries.reduce((s, e) => s + (e.count ?? 0), 0);
  if (!opts.d6Shown && !opts.d6Hidden && d6Triggered({ day: opts.day, diaryDrinks, drinksPerWeek: opts.drinksPerWeek, daysSinceDay0: opts.daysSinceDay0 })) return 'D6';
  if (d7Triggered(opts.entries) && d7Allowed(opts.d7LastShownAt, opts.now)) return 'D7';
  if (opts.moodBefore !== undefined && last.moodMorning !== undefined && last.moodMorning < opts.moodBefore) return 'gap';
  return 'saved';
}

/** Redo days skip the drink diary and "Yesterday's task": the daily check-in covers drinking. */
export function skipsDiary(day: number, redo?: boolean): boolean {
  return Boolean(redo) && (day === 6 || day === 7);
}

/** Safety rule 5: no exercise before Day 7 may ask the user to drink less (D.6 only asks to go back to normal). */
export const COUNTS_AS_CUT_DOWN_PROMPT = /\b(drink less|cut down|cut back|fewer drinks)\b/i;

/* ---------------------------------------------------------------- 7.7 low-risk lead */

/** The low-risk lead on 7.7 shows only when every condition holds. The danger list always shows. */
export function lowRiskLead(opts: { route: Route; a1?: number; d5Fired: boolean; d6ShownAt?: number; day7Q1?: boolean; now: number }): boolean {
  const d6Recent = opts.d6ShownAt !== undefined && opts.now - opts.d6ShownAt < 3 * 24 * 3600e3;
  return opts.route === 'safe' && opts.a1 !== A1.fourPlusWeek && !opts.d5Fired && !d6Recent && opts.day7Q1 === false;
}

/* ---------------------------------------------------------------- After Day 7: Question 0 */

export type BodySign =
  | 'shaky' | 'sweating' | 'feelingSick' | 'sickAgain' | 'racingHeart' | 'anxious'
  | 'hallucinations' | 'confused' | 'unsteady' | 'fit' | 'chestPain' | 'fever';
export const BODY_SIGNS: readonly BodySign[] = ['shaky', 'sweating', 'feelingSick', 'sickAgain', 'racingHeart', 'anxious', 'hallucinations', 'confused', 'unsteady', 'fit', 'chestPain', 'fever'];
const EMERGENCY_SIGNS: readonly BodySign[] = ['sickAgain', 'hallucinations', 'confused', 'unsteady', 'fit', 'chestPain', 'fever'];

/** Question 0 triage, first match wins. "Racing heart" alone stays a mild sign. */
export function bodyTriage(ticks: readonly BodySign[]): 'emergency' | 'several' | 'one' | 'none' {
  if (ticks.some((t) => EMERGENCY_SIGNS.includes(t))) return 'emergency';
  if (ticks.length >= 2) return 'several';
  if (ticks.length === 1) return 'one';
  return 'none';
}

/** Question 0 shows on program Days 8 to 10 (all routes), and every morning for `recentStop` until 7 days after `stopDate`. */
export function showsBodyQuestion(opts: { programDay?: number; recentStopDaysAgo?: number }): boolean {
  if (opts.programDay !== undefined && opts.programDay >= 8 && opts.programDay <= 10) return true;
  return opts.recentStopDaysAgo !== undefined && opts.recentStopDaysAgo <= 7;
}

/* ---------------------------------------------------------------- Slip routing (Slip 2b, 2c, 5) */

export type SlipAmount = 'oneTwo' | 'few' | 'lot';
export const SLIP_AMOUNTS: readonly SlipAmount[] = ['oneTwo', 'few', 'lot'];
export type SlipNow = 'stopped' | 'some' | 'most';
export const SLIP_NOW: readonly SlipNow[] = ['stopped', 'some', 'most'];

/** Slip 2b shows after "A few drinks in one day" or "A lot, on more than one day". */
export const showsSlipRightNow = (amount: SlipAmount) => amount !== 'oneTwo';

/** The three A-8 conditions that move a user to `withdrawal` after a slip. */
export function slipMovesToWithdrawal(opts: { amount: SlipAmount; now?: SlipNow; route: Route; day0: Pick<DerivedFlags, 'midMostDays' | 'heavyMostDays' | 'bingeHeavy'> }): boolean {
  if (opts.amount === 'lot' && opts.now !== undefined && opts.now !== 'stopped') return true;
  if (opts.route === 'withdrawal') return true;
  return opts.now === 'most' && (opts.day0.midMostDays || opts.day0.heavyMostDays || opts.day0.bingeHeavy);
}

/** Which Slip 2b reply shows. */
export function slipRightNowReply(amount: SlipAmount, now: SlipNow, moved: boolean): 'watch' | 'good' | 'some' | 'doctor' | 'safe' {
  if (now === 'stopped') return amount === 'lot' ? 'watch' : 'good';
  if (moved) return 'doctor';
  return now === 'some' ? 'some' : 'safe';
}

/** Repeat heavy slips hide "Redo Day 6 and Day 7" and show "Talk to a doctor first". */
export function slipRedoHidden(opts: { slips: readonly { at: number; amount: SlipAmount }[]; s4?: boolean; s5?: boolean }): boolean {
  const last = opts.slips[opts.slips.length - 1];
  if (!last || last.amount !== 'lot') return false;
  if (opts.s4 || opts.s5) return true;
  return opts.slips.slice(0, -1).some((s) => s.amount === 'lot' && last.at - s.at <= 60 * 24 * 3600e3);
}

/** Two "Low" answers on Slip 2c within 14 days show the doctor card. */
export function slipLowShowsDoctorCard(lowAt: readonly number[], now: number): boolean {
  return lowAt.filter((t) => now - t <= 14 * 24 * 3600e3).length >= 2;
}
