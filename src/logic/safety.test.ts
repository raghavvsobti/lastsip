/**
 * Version 3 safety model. One test per worked combination 1 to 23 in
 * content/exercises_integration_v2.md section 7.1 (case 12b included), then the
 * rules around it.
 */
import { FEATURE_DEFAULTS, featureOn, showsUaeLine } from '@/config/features';

import { day7Lock, day7NoDrink, day7Status, showsDay7DatePicker, type Day7Context, type DoctorPlan } from './day7';
import {
  A1,
  A2,
  babyFlag,
  bodyTriage,
  checkReasons,
  d5Triggered,
  d5bTriggered,
  d6Paragraph,
  d6Triggered,
  d7Allowed,
  d7Triggered,
  diaryNext,
  doctorBody,
  doctorTopLines,
  emptyAnswers,
  epilepsyLine,
  gad2Score,
  keepDrinkingLine,
  lowRiskLead,
  moodCardParts,
  phq2Score,
  routeFor,
  routeOf,
  routeScreen,
  safetyQuestions,
  showsBodyQuestion,
  showsSuicideQuestion,
  showsWithdrawalExtraLines,
  skipsDiary,
  slipLowShowsDoctorCard,
  slipMovesToWithdrawal,
  slipRedoHidden,
  slipRightNowReply,
  videoVariant,
  COUNTS_AS_CUT_DOWN_PROMPT,
  type SafetyAnswers,
  type SafetyInput,
} from './safety';
import { HOUR } from './time';

const T6 = new Date(2026, 11, 10, 20, 0).getTime(); // Day 6 done, 20:00 on 10 December
const NOW_LATER = new Date(2026, 11, 30, 12, 0).getTime();

function input(audit: [number, number, number] | undefined, over: Partial<SafetyAnswers> = {}, extra: Partial<SafetyInput> = {}): SafetyInput {
  return { audit, answers: { ...emptyAnswers(), ...over }, ...extra };
}

function ctxOf(i: SafetyInput, over: Partial<Day7Context> = {}): Day7Context {
  return {
    route: routeFor(i),
    baby: babyFlag(i),
    alreadyStopped: i.alreadyStopped,
    liver: i.answers.s6.includes('liver'),
    epilepsyCheck: routeFor(i) === 'check' && i.answers.s6.includes('epilepsy'),
    day6DoneAt: T6,
    ...over,
  };
}

const DATE = '2026-12-14';
const plan = (p: DoctorPlan) => ({ doctorPlan: p });

describe('worked combinations (section 7.1)', () => {
  it('1: weekly drinker, all No: safe, 0.4a, Day 7 on plan.day7Date, drink allowed', () => {
    const i = input([3, 1, 1], { s3: 'fine' });
    expect(routeOf(i)).toBe('safe');
    expect(routeScreen(i)).toBe('0.4a');
    const c = ctxOf(i, { day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(day7Status(c, NOW_LATER)).toEqual({ kind: 'open', since: new Date(2026, 11, 14).getTime() });
    expect(day7NoDrink(c)).toBe(false);
  });

  it('2: most days, 1 or 2 drinks, S3 fine: safe', () => {
    const i = input([4, 0, 0], { s3: 'fine' });
    expect(routeOf(i)).toBe('safe');
    expect(routeScreen(i)).toBe('0.4a');
  });

  it('3: most days, 5 or 6 drinks, AUDIT-C 8: check with binge and most-days lines', () => {
    const i = input([4, 2, 2], { s3: 'fine' });
    expect(routeOf(i)).toBe('check');
    expect(routeScreen(i)).toBe('0.4c');
    expect(checkReasons(i)).toEqual(['binge', 'midMostDays']);
    expect(day7Lock(ctxOf(i))).toBe('none');
  });

  it('4: most days, 7 to 9 drinks: withdrawal, 0.4b Body A, closed until 0.4b-plan', () => {
    const i = input([4, 3, 3], { s3: 'fine' });
    expect(routeOf(i)).toBe('withdrawal');
    expect(routeScreen(i)).toBe('0.4b');
    expect(doctorBody(i)).toBe('A');
    expect(day7Status(ctxOf(i), NOW_LATER)).toEqual({ kind: 'locked', lock: 'doctorPlan' });
  });

  it('5: weekly, 10 or more drinks, AUDIT-C 9: check with the binge line', () => {
    const i = input([3, 4, 2], { s3: 'fine' });
    expect(routeOf(i)).toBe('check');
    expect(checkReasons(i)).toEqual(['binge']);
    expect(day7Lock(ctxOf(i))).toBe('none');
  });

  it('6: most days, 3 or 4 drinks, S3 symptoms: withdrawal, Body A', () => {
    const i = input([4, 1, 0], { s3: 'symptoms' });
    expect(routeOf(i)).toBe('withdrawal');
    expect(doctorBody(i)).toBe('A');
    expect(day7Lock(ctxOf(i))).toBe('doctorPlan');
  });

  it('7: liver problems: check with the liver line, no-drink Day 7', () => {
    const i = input([3, 1, 0], { s6: ['liver'] });
    expect(routeOf(i)).toBe('check');
    expect(checkReasons(i)).toEqual(['liver']);
    const c = ctxOf(i, { day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(day7NoDrink(c)).toBe(true);
  });

  it('8: mental health condition and mood medicine, PHQ-2 4: check, suicide question and mood card', () => {
    const i = input([3, 1, 0], { s6: ['mental'], s8b: true });
    expect(routeOf(i)).toBe('check');
    expect(checkReasons(i)).toEqual(['mental', 'moodMed']);
    expect(showsSuicideQuestion(4)).toBe(true);
    expect(moodCardParts(4, 0)).toEqual(['lowMood']);
    expect(day7NoDrink(ctxOf(i))).toBe(false);
  });

  it('9: sedative or opioid medicine: medicine, Body B with the S8 line, closed, no-drink', () => {
    const i = input([2, 0, 0], { s8: true });
    expect(routeOf(i)).toBe('medicine');
    expect(routeScreen(i)).toBe('0.4b');
    expect(doctorBody(i)).toBe('B');
    expect(doctorTopLines(i)).toEqual(['s8']);
    const c = ctxOf(i);
    expect(day7Lock(c)).toBe('doctorPlan');
    expect(day7NoDrink(c)).toBe(true);
  });

  it('10: other drugs, not daily opioids: check with the drugs line', () => {
    const i = input([3, 0, 0], { s9: true, s9b: false });
    expect(routeOf(i)).toBe('check');
    expect(checkReasons(i)).toEqual(['drugs']);
  });

  it('11: other drugs with daily opioids: medicine, Body B with the S9 line', () => {
    const i = input([3, 0, 0], { s9: true, s9b: true });
    expect(routeOf(i)).toBe('medicine');
    expect(doctorBody(i)).toBe('B');
    expect(doctorTopLines(i)).toEqual(['s9']);
    expect(day7NoDrink(ctxOf(i))).toBe(true);
  });

  it('12: epilepsy with 5 or 6 drinks on most days: withdrawal', () => {
    const i = input([4, 2, 1], { s6: ['epilepsy'] });
    expect(routeOf(i)).toBe('withdrawal');
    expect(doctorBody(i)).toBe('A');
    expect(day7Lock(ctxOf(i))).toBe('doctorPlan');
  });

  it('12b: epilepsy with big sessions only: check, epilepsy-binge line, no-drink', () => {
    const i = input([3, 4, 1], { s6: ['epilepsy'] });
    expect(routeOf(i)).toBe('check');
    expect(checkReasons(i)).toContain('epilepsy');
    expect(epilepsyLine(i)).toBe('binge');
    const c = ctxOf(i, { day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(day7NoDrink(c)).toBe(true);
  });

  it('13: trying for a baby: safe + trying_stop_now, no lock, no 0.6d, opens 12 h after Day 6, no-drink', () => {
    const i = input([3, 1, 0], { s7: ['trying'] });
    expect(routeOf(i)).toBe('safe');
    expect(babyFlag(i)).toBe('trying_stop_now');
    const c = ctxOf(i);
    expect(showsDay7DatePicker(c, '0.6d')).toBe(false);
    expect(day7Status(c, T6 + 12 * HOUR)).toEqual({ kind: 'open', since: T6 + 12 * HOUR });
    expect(day7NoDrink(c)).toBe(true);
  });

  it('14: pregnant with sweats: withdrawal + pregnant_dependent, closed, no-drink', () => {
    const i = input([3, 1, 0], { s7: ['pregnant'], s2: true });
    expect(routeOf(i)).toBe('withdrawal');
    expect(babyFlag(i)).toBe('pregnant_dependent');
    expect(doctorBody(i)).toBe('A');
    const c = ctxOf(i);
    expect(day7Lock(c)).toBe('doctorPlan');
    expect(day7NoDrink(c)).toBe(true);
  });

  it('15: breastfeeding on sedatives: medicine + bf_stop_now, still closed until 0.4b-plan', () => {
    const i = input([3, 1, 0], { s7: ['breastfeeding'], s8: true });
    expect(routeOf(i)).toBe('medicine');
    expect(babyFlag(i)).toBe('bf_stop_now');
    const c = ctxOf(i);
    expect(day7Lock(c)).toBe('doctorPlan');
    expect(day7NoDrink(c)).toBe(true);
  });

  it('16: a safe or check user who later sees D.5 moves to withdrawal', () => {
    const before = input([3, 1, 0]);
    expect(routeOf(before)).toBe('safe');
    const after = { ...before, diaryEscalated: true };
    expect(routeOf(after)).toBe('withdrawal');
    expect(showsWithdrawalExtraLines(after)).toBe(true);
    expect(day7Lock(ctxOf(after))).toBe('doctorPlan');
  });

  it('17: slip, still drinking most days with the slip rule met: withdrawal, redo closed', () => {
    const i = input([4, 2, 1]);
    const moved = slipMovesToWithdrawal({ amount: 'few', now: 'most', route: routeFor(i), day0: { midMostDays: true, heavyMostDays: false, bingeHeavy: false } });
    expect(moved).toBe(true);
    const after = { ...i, slipEscalated: true };
    expect(routeOf(after)).toBe('withdrawal');
    expect(day7Lock(ctxOf(after, { redo: true }))).toBe('doctorPlan');
  });

  it('18: withdrawal with option 4 (safe on my own): opens on plan.day7Date with both buttons', () => {
    const i = input([4, 3, 3]);
    const c = ctxOf(i, { ...plan({ outcome: 'safeAlone', talkedAt: T6 }), day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(showsDay7DatePicker(c, '6.5d')).toBe(true);
    expect(day7Status(c, NOW_LATER).kind).toBe('open');
    expect(day7NoDrink(c)).toBe(false);
  });

  it('19: withdrawal with option 3 and a date: opens on the date, no-drink', () => {
    const i = input([4, 3, 3]);
    const c = ctxOf(i, { ...plan({ outcome: 'taper', date: DATE, talkedAt: T6 }), day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(day7Status(c, new Date(2026, 11, 13, 23).getTime())).toEqual({ kind: 'waiting', opensAt: new Date(2026, 11, 14).getTime() });
    expect(day7NoDrink(c)).toBe(true);
  });

  it('20: stopped 2 days ago after heavy daily drinking: withdrawal, 0.4d, body question, no-drink on option 4', () => {
    const i = input([4, 3, 2], {}, { alreadyStopped: true, stopDaysAgo: 2 });
    expect(routeOf(i)).toBe('withdrawal');
    expect(routeScreen(i)).toBe('0.4d');
    expect(showsBodyQuestion({ recentStopDaysAgo: 2 })).toBe(true);
    expect(day7Lock(ctxOf(i))).toBe('doctorPlan');
    expect(day7NoDrink(ctxOf(i, plan({ outcome: 'safeAlone', talkedAt: T6 })))).toBe(true);
    expect(keepDrinkingLine(i)).toEqual({ kind: 'stoppedWithdrawal' });
  });

  it('21: stopped 2 days ago, light drinking: safe, 0.4a, body question pushes, no-drink', () => {
    const i = input([3, 1, 0], {}, { alreadyStopped: true, stopDaysAgo: 2 });
    expect(routeOf(i)).toBe('safe');
    expect(routeScreen(i)).toBe('0.4a');
    expect(showsBodyQuestion({ recentStopDaysAgo: 2 })).toBe(true);
    const c = ctxOf(i, { day7Date: DATE });
    expect(day7Lock(c)).toBe('none');
    expect(day7NoDrink(c)).toBe(true);
    expect(keepDrinkingLine(i)).toEqual({ kind: 'stopped' });
  });

  it('22: stopped 30 days ago with a past detox: check with the past-detox line', () => {
    const i = input(undefined, { s5: true }, { alreadyStopped: true, stopDaysAgo: 30 });
    expect(routeOf(i)).toBe('check');
    expect(routeScreen(i)).toBe('0.4c');
    expect(checkReasons(i)).toEqual(['pastDetox']);
    expect(day7NoDrink(ctxOf(i, { day7Date: DATE }))).toBe(true);
  });

  it('23: trying, no date set (V-1): opens 12 h after Day 6, no lock, no-drink', () => {
    const i = input([3, 1, 0], { s7: ['trying'] });
    const c = ctxOf(i, { day7Date: null });
    expect(day7Status(c, T6 + 11 * HOUR)).toEqual({ kind: 'waiting', opensAt: T6 + 12 * HOUR });
    expect(day7Status(c, T6 + 12 * HOUR).kind).toBe('open');
    expect(day7NoDrink(c)).toBe(true);
  });
});

describe('routing details', () => {
  it('"Never" without already_stopped is 0.2n and no program', () => {
    expect(routeOf(input([0, 0, 0]))).toBe('none');
    expect(routeScreen(input([0, 0, 0]))).toBe('0.2n');
  });
  it('an old stop never routes to withdrawal from Day 0 answers', () => {
    expect(routeOf(input(undefined, { s4: true, s5: true }, { alreadyStopped: true, stopDaysAgo: 8 }))).toBe('check');
  });
  it('withdrawal wins over medicine, and Body A keeps the S8 line on top', () => {
    const i = input([4, 3, 3], { s8: true, s6: ['heart'] });
    expect(routeOf(i)).toBe('withdrawal');
    expect(doctorTopLines(i)).toEqual(['s8', 'liverHeart']);
  });
  it('Body A uses the past-fit paragraph when only S4 or S5 route the user', () => {
    expect(doctorBody(input([3, 1, 0], { s4: true }))).toBe('A_pastFit');
    expect(doctorBody(input([3, 1, 0], { s4: true, s1: true }))).toBe('A');
  });
  it('saves from before version 3 on the old dependence route keep withdrawal', () => {
    expect(routeOf(input([3, 1, 0], {}, { legacyDependence: true }))).toBe('withdrawal');
  });
  it('asks S3 only for 2 to 3 times a week or more, skips S1 to S3 for old stops, S9b only after S9', () => {
    expect(safetyQuestions({ a1: A1.twoToFourMonth })).toEqual(['s1', 's2', 's4', 's5', 's6', 's7', 's8', 's8b', 's9']);
    expect(safetyQuestions({ a1: A1.twoToThreeWeek, s9: true })).toContain('s3');
    expect(safetyQuestions({ a1: A1.twoToThreeWeek, s9: true })).toContain('s9b');
    expect(safetyQuestions({ oldStop: true })[0]).toBe('s4');
  });
});

describe('baby flags', () => {
  it('picks pregnant, then breastfeeding, then trying', () => {
    expect(babyFlag(input([3, 1, 0], { s7: ['trying', 'breastfeeding'] }))).toBe('bf_stop_now');
    expect(babyFlag(input([3, 1, 0], { s7: ['trying', 'pregnant'] }))).toBe('pregnant_stop_now');
    expect(babyFlag(input([4, A2.tenPlus, 4], { s7: ['trying'] }))).toBe('trying_dependent');
  });
  it('pregnant_stop_now opens Day 7 after "I\'ve talked to a doctor", at the later of the two times', () => {
    const i = input([3, 1, 0], { s7: ['pregnant'] });
    expect(day7Lock(ctxOf(i))).toBe('talkedToDoctor');
    const talked = T6 + 20 * HOUR;
    expect(day7Status(ctxOf(i, plan({ outcome: 'noPlan', talkedAt: talked })), talked)).toEqual({ kind: 'open', since: talked });
  });
  it('replaces the keep-drinking line, baby flag first', () => {
    expect(keepDrinkingLine(input([4, 3, 3], { s7: ['pregnant'] }, { alreadyStopped: true }))).toEqual({ kind: 'baby', flag: 'pregnant_dependent' });
    expect(keepDrinkingLine(input([4, 3, 3]))).toEqual({ kind: 'keep' });
    expect(keepDrinkingLine(input([3, 1, 0]))).toEqual({ kind: 'none' });
  });
  it('videos follow the V-2 order', () => {
    expect(videoVariant(input([4, 3, 3], { s7: ['trying'] }))).toBe('noDrink');
    expect(videoVariant(input([4, 3, 3]))).toBe('withdrawal');
    expect(videoVariant(input([3, 1, 0], { s8: true }))).toBe('doctor');
    expect(videoVariant(input([3, 1, 0]))).toBe('default');
  });
});

describe('0.4b-plan outcomes and Day 7 open times', () => {
  const w = input([4, 3, 3]);
  it('options 1 and 3 without a date ask for a stop day; 5 and 6 stay closed', () => {
    expect(day7Lock(ctxOf(w, plan({ outcome: 'medicine', date: null })))).toBe('setStopDay');
    expect(day7Lock(ctxOf(w, plan({ outcome: 'taper' })))).toBe('setStopDay');
    expect(day7Lock(ctxOf(w, plan({ outcome: 'noPlan' })))).toBe('doctorPlan');
    expect(day7Lock(ctxOf(w, plan({ outcome: 'notSeen' })))).toBe('doctorPlan');
  });
  it('option 2 opens at the later of "I\'m home" and Day 6 + 12 h', () => {
    expect(day7Lock(ctxOf(w, plan({ outcome: 'clinic', date: DATE })))).toBe('imHome');
    expect(day7Lock(ctxOf(w, plan({ outcome: 'clinic', date: null })))).toBe('setClinicDay');
    const home = T6 + 2 * HOUR;
    expect(day7Status(ctxOf(w, plan({ outcome: 'clinic', home: true, homeAt: home })), home).kind).toBe('waiting');
    const homeLate = T6 + 30 * HOUR;
    expect(day7Status(ctxOf(w, plan({ outcome: 'clinic', home: true, homeAt: homeLate })), homeLate)).toEqual({ kind: 'open', since: homeLate });
  });
  it('never opens sooner than 12 hours after Day 6, even with an earlier date', () => {
    const c = ctxOf(input([3, 1, 0]), { day7Date: '2026-12-10' });
    expect(day7Status(c, T6 + HOUR)).toEqual({ kind: 'waiting', opensAt: T6 + 12 * HOUR });
  });
  it('a slip redo ignores the date: 12 hours after the redo of Day 6, always no-drink', () => {
    const c = ctxOf(input([3, 1, 0]), { day7Date: '2027-01-30', redo: true });
    expect(day7Status(c, T6 + 12 * HOUR).kind).toBe('open');
    expect(day7NoDrink(c)).toBe(true);
    expect(showsDay7DatePicker(c, '7.1a')).toBe(false);
  });
  it('is blocked while Day 6 is not done', () => {
    expect(day7Status(ctxOf(input([3, 1, 0]), { day6DoneAt: undefined }), NOW_LATER)).toEqual({ kind: 'blocked' });
  });
});

describe('mood', () => {
  it('scores PHQ-2 and GAD-2 from 0 to 6', () => {
    expect(phq2Score(1, 2)).toBe(3);
    expect(gad2Score(3, 3)).toBe(6);
    expect(() => phq2Score(4, 0)).toThrow(RangeError);
  });
  it('asks the suicide question at PHQ-2 3 or more only; worry alone shows the worry part', () => {
    expect(showsSuicideQuestion(2)).toBe(false);
    expect(moodCardParts(0, 3)).toEqual(['worry']);
    expect(moodCardParts(3, 3)).toEqual(['lowMood', 'worry']);
    expect(moodCardParts(2, 2)).toEqual([]);
  });
});

describe('drink diary rules', () => {
  const day = 24 * HOUR;
  const e = (count: number, at: number, flags: string[] = []) => ({ loggedAt: at, drank: true, count, morningFlags: flags });
  it('D.5 fires on shakes or a morning drink', () => {
    expect(d5Triggered([e(2, 0, ['shakes'])])).toBe(true);
    expect(d5Triggered([e(0, 0, ['morning_drink'])])).toBe(true);
  });
  it('D.5 fires on 10+ twice in 7 days, or once for near-daily drinkers; otherwise D.5b', () => {
    expect(d5Triggered([e(12, 0), e(10, 3 * day)])).toBe(true);
    expect(d5Triggered([e(12, 0), e(10, 8 * day)])).toBe(false);
    expect(d5Triggered([e(10, 0)], A1.fourPlusWeek)).toBe(true);
    expect(d5Triggered([e(10, 0)], A1.twoToThreeWeek)).toBe(false);
    expect(d5bTriggered([e(10, 0)], A1.twoToThreeWeek, undefined, 0)).toBe(true);
    expect(d5bTriggered([e(10, 0)], A1.twoToThreeWeek, -3 * day, 0)).toBe(false);
    expect(diaryNext({ entries: [e(10, 0)], day: 2, a1: 3, drinksPerWeek: 50, daysSinceDay0: 2, now: 0 })).toBe('D5b');
  });
  it('D.6 from Day 4 above 1.5 times the normal week, hidden for option 3', () => {
    expect(d6Triggered({ day: 3, diaryDrinks: 100, drinksPerWeek: 7, daysSinceDay0: 3 })).toBe(false);
    expect(d6Triggered({ day: 4, diaryDrinks: 7, drinksPerWeek: 7, daysSinceDay0: 4 })).toBe(true);
    expect(diaryNext({ entries: [e(7, 0)], day: 4, drinksPerWeek: 7, daysSinceDay0: 4, d6Hidden: true, now: 0 })).toBe('saved');
  });
  it('D.6 third paragraph: slow for withdrawal, keep normal for safe and check, baby lines for baby flags', () => {
    expect(d6Paragraph(input([4, 3, 3]))).toBe('slow');
    expect(d6Paragraph(input([3, 1, 0]))).toBe('keepNormal');
    expect(d6Paragraph(input([3, 1, 0], { s7: ['pregnant'] }))).toBe('baby');
  });
  it('D.7 after two low mornings, at most once every 7 days', () => {
    expect(d7Triggered([{ loggedAt: 0, drank: false, moodMorning: 2 }, { loggedAt: 1, drank: false, moodMorning: 1 }])).toBe(true);
    expect(d7Allowed(0, 6 * day)).toBe(false);
    expect(d7Allowed(0, 7 * day)).toBe(true);
  });
  it('redo days skip the diary', () => {
    expect(skipsDiary(6, true)).toBe(true);
    expect(skipsDiary(5, true)).toBe(false);
  });
  it('no cut-down wording in the rule pattern check', () => {
    expect(COUNTS_AS_CUT_DOWN_PROMPT.test('please drink less')).toBe(true);
  });
});

describe('7.7 low-risk lead', () => {
  it('only for safe, not near-daily, no D.5, no recent D.6 and 7.0 Question 1 No', () => {
    const base = { route: 'safe' as const, a1: 3, d5Fired: false, day7Q1: false, now: 10 * 24 * HOUR };
    expect(lowRiskLead(base)).toBe(true);
    expect(lowRiskLead({ ...base, route: 'check' })).toBe(false);
    expect(lowRiskLead({ ...base, a1: 4 })).toBe(false);
    expect(lowRiskLead({ ...base, d6ShownAt: 9 * 24 * HOUR })).toBe(false);
    expect(lowRiskLead({ ...base, day7Q1: undefined })).toBe(false);
  });
});

describe('Question 0 (Days 8 to 10)', () => {
  it('triages the signs, first match wins', () => {
    expect(bodyTriage(['fever'])).toBe('emergency');
    expect(bodyTriage(['racingHeart'])).toBe('one');
    expect(bodyTriage(['shaky', 'sweating'])).toBe('several');
    expect(bodyTriage([])).toBe('none');
  });
  it('shows on program Days 8 to 10 and for recent stoppers', () => {
    expect(showsBodyQuestion({ programDay: 8 })).toBe(true);
    expect(showsBodyQuestion({ programDay: 11 })).toBe(false);
    expect(showsBodyQuestion({ programDay: 20, recentStopDaysAgo: 7 })).toBe(true);
  });
});

describe('slip routing', () => {
  const day0 = { midMostDays: false, heavyMostDays: false, bingeHeavy: false };
  it('moves to withdrawal only on the three A-8 conditions', () => {
    expect(slipMovesToWithdrawal({ amount: 'lot', now: 'some', route: 'safe', day0 })).toBe(true);
    expect(slipMovesToWithdrawal({ amount: 'lot', now: 'stopped', route: 'safe', day0 })).toBe(false);
    expect(slipMovesToWithdrawal({ amount: 'few', now: 'most', route: 'safe', day0 })).toBe(false);
    expect(slipMovesToWithdrawal({ amount: 'few', now: 'most', route: 'safe', day0: { ...day0, bingeHeavy: true } })).toBe(true);
    expect(slipMovesToWithdrawal({ amount: 'oneTwo', route: 'withdrawal', day0 })).toBe(true);
  });
  it('picks the Slip 2b reply', () => {
    expect(slipRightNowReply('lot', 'stopped', false)).toBe('watch');
    expect(slipRightNowReply('few', 'stopped', false)).toBe('good');
    expect(slipRightNowReply('few', 'some', false)).toBe('some');
    expect(slipRightNowReply('few', 'most', false)).toBe('safe');
    expect(slipRightNowReply('lot', 'most', true)).toBe('doctor');
  });
  it('hides the redo after a second heavy slip in 60 days, or any heavy slip with S4 or S5', () => {
    const d = 24 * HOUR;
    expect(slipRedoHidden({ slips: [{ at: 0, amount: 'lot' }, { at: 50 * d, amount: 'lot' }] })).toBe(true);
    expect(slipRedoHidden({ slips: [{ at: 0, amount: 'lot' }, { at: 61 * d, amount: 'lot' }] })).toBe(false);
    expect(slipRedoHidden({ slips: [{ at: 0, amount: 'lot' }], s5: true })).toBe(true);
    expect(slipRedoHidden({ slips: [{ at: 0, amount: 'few' }], s5: true })).toBe(false);
  });
  it('two "Low" answers in 14 days show the doctor card', () => {
    const d = 24 * HOUR;
    expect(slipLowShowsDoctorCard([0, 13 * d], 13 * d)).toBe(true);
    expect(slipLowShowsDoctorCard([0, 15 * d], 15 * d)).toBe(false);
  });
});

describe('feature flags (off until sign-off)', () => {
  it('every hidden item defaults off', () => {
    expect(Object.values(FEATURE_DEFAULTS).every((v) => v === false)).toBe(true);
    for (const f of Object.keys(FEATURE_DEFAULTS) as (keyof typeof FEATURE_DEFAULTS)[]) {
      expect(featureOn(f, { devTools: undefined, features: f })).toBe(false);
    }
    expect(featureOn('normsCard', { devTools: 'true', features: 'normsCard' })).toBe(true);
  });
  it('never renders the UAE line while the figure is empty', () => {
    expect(showsUaeLine('')).toBe(false);
    expect(showsUaeLine('94%')).toBe(true);
  });
});
