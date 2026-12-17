import { dayStatus, isDay7Locked, type ProgramState } from './program';
import {
  d5Triggered,
  d6Triggered,
  d7Allowed,
  d7Triggered,
  day7Locked,
  diaryNext,
  escalate,
  hidesDrinkOption,
  noDrinkDay7,
  phq2Score,
  pregnancyFlag,
  routeKind,
  showsMedicineLine,
  showsMoodCard,
  showsOtherDrugsLine,
  skipsDiary,
  COUNTS_AS_CUT_DOWN_PROMPT,
  type SafetyInput,
} from './safety';

const NO = Array.from({ length: 9 }, () => false);
const yes = (...qs: number[]) => NO.map((_, i) => qs.includes(i + 1));
const input = (answers: boolean[], audit: [number, number, number] = [1, 0, 0], diaryEscalated = false): SafetyInput => ({ audit, answers, diaryEscalated });

describe('routing by safety question', () => {
  it('is safe when all 9 answers are No and the score is low', () => {
    expect(routeKind(input(NO))).toBe('safe');
  });
  it.each([1, 2, 3, 4, 5])('question %i is a dependence route', (q) => {
    expect(routeKind(input(yes(q)))).toBe('dependence');
  });
  it.each([6, 7, 8, 9])('question %i alone is the "other routes" body', (q) => {
    expect(routeKind(input(yes(q)))).toBe('other');
  });
  it('AUDIT-C 8 or more is a dependence route', () => {
    expect(routeKind(input(NO, [4, 3, 1]))).toBe('dependence');
  });
  it('"10 or more" drinks a day is a dependence route', () => {
    expect(routeKind(input(NO, [1, 4, 0]))).toBe('dependence');
  });
  it('dependence wins when both kinds apply', () => {
    expect(routeKind(input(yes(3, 8)))).toBe('dependence');
  });
  it('shows the question 8 and question 9 lines only for those answers', () => {
    expect(showsMedicineLine(yes(8))).toBe(true);
    expect(showsMedicineLine(yes(9))).toBe(false);
    expect(showsOtherDrugsLine(yes(9))).toBe(true);
    expect(showsOtherDrugsLine(yes(8))).toBe(false);
  });
  it('requires nine answers', () => {
    expect(() => routeKind(input([false]))).toThrow(RangeError);
  });
});

describe('pregnancy flags', () => {
  it('is none when question 7 is No', () => {
    expect(pregnancyFlag(input(yes(3)))).toBe('none');
  });
  it('pregnant_stop_now: pregnant and no dependence route', () => {
    expect(pregnancyFlag(input(yes(7)))).toBe('pregnant_stop_now');
    expect(pregnancyFlag(input(yes(7, 6, 8, 9)))).toBe('pregnant_stop_now');
  });
  it.each([1, 2, 3, 4, 5])('pregnant_dependent when question %i is Yes', (q) => {
    expect(pregnancyFlag(input(yes(7, q)))).toBe('pregnant_dependent');
  });
  it('pregnant_dependent for AUDIT-C 8+ and for "10 or more"', () => {
    expect(pregnancyFlag(input(yes(7), [4, 3, 1]))).toBe('pregnant_dependent');
    expect(pregnancyFlag(input(yes(7), [1, 4, 0]))).toBe('pregnant_dependent');
  });
  it('D.5 moves pregnant_stop_now to pregnant_dependent and never back', () => {
    const base = input(yes(7));
    expect(pregnancyFlag(base)).toBe('pregnant_stop_now');
    const escalated = escalate(base);
    expect(pregnancyFlag(escalated)).toBe('pregnant_dependent');
    expect(routeKind(escalated)).toBe('dependence');
    expect(pregnancyFlag({ ...escalated, answers: NO })).toBe('none');
  });
});

describe('Day 7 lock', () => {
  const none = { seen: false, planConfirmed: false };
  it('does not lock users on the safe route', () => {
    expect(day7Locked('safe', 'none', none)).toBe(false);
    expect(day7Locked(undefined, 'none', none)).toBe(false);
  });
  it.each(['dependence', 'other'] as const)('locks the %s route until "Yes, I have a plan"', (r) => {
    expect(day7Locked(r, 'none', none)).toBe(true);
    expect(day7Locked(r, 'none', { seen: true, planConfirmed: false })).toBe(true);
    expect(day7Locked(r, 'none', { seen: true, planConfirmed: true })).toBe(false);
  });
  it('pregnant_dependent stays closed until a plan is confirmed', () => {
    expect(day7Locked('dependence', 'pregnant_dependent', { seen: true, planConfirmed: false })).toBe(true);
    expect(day7Locked('dependence', 'pregnant_dependent', { seen: true, planConfirmed: true })).toBe(false);
  });
  it('pregnant_stop_now opens after "I have seen a doctor" only', () => {
    expect(day7Locked('other', 'pregnant_stop_now', none)).toBe(true);
    expect(day7Locked('other', 'pregnant_stop_now', { seen: true, planConfirmed: false })).toBe(false);
  });
  it('is wired through the program state', () => {
    const s: ProgramState = { completedAt: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 }, route: 'doctor', doctorPlanConfirmed: false, routeKind: 'other', pregnancy: 'pregnant_stop_now' };
    expect(isDay7Locked(s)).toBe(true);
    expect(dayStatus(7, { ...s, doctorSeen: true }, 10 ** 12).kind).toBe('open');
    expect(dayStatus(7, { ...s, pregnancy: 'pregnant_dependent', doctorSeen: true }, 10 ** 12).kind).toBe('doctorLocked');
  });
});

describe('PHQ-2 scoring', () => {
  it('adds the two option indexes', () => {
    expect(phq2Score(0, 0)).toBe(0);
    expect(phq2Score(1, 1)).toBe(2);
    expect(phq2Score(3, 3)).toBe(6);
  });
  it('shows the mood card at 3 or more only', () => {
    expect(showsMoodCard(1, 1)).toBe(false);
    expect(showsMoodCard(2, 0)).toBe(false);
    expect(showsMoodCard(2, 1)).toBe(true);
    expect(showsMoodCard(0, 3)).toBe(true);
  });
  it('rejects out of range answers', () => {
    expect(() => phq2Score(4, 0)).toThrow(RangeError);
    expect(() => phq2Score(-1, 0)).toThrow(RangeError);
    expect(() => phq2Score(1.5, 0)).toThrow(RangeError);
  });
  it('the mood score never changes the routing', () => {
    expect(routeKind(input(NO))).toBe('safe');
  });
});

describe('no drink on redo, pregnancy and choice', () => {
  it('uses the no-drink Day 7 for either pregnancy flag, a redo, or the user choice', () => {
    expect(noDrinkDay7({ flag: 'pregnant_stop_now' })).toBe(true);
    expect(noDrinkDay7({ flag: 'pregnant_dependent' })).toBe(true);
    expect(noDrinkDay7({ flag: 'none', redo: true })).toBe(true);
    expect(noDrinkDay7({ flag: 'none', chosenNoDrink: true })).toBe(true);
    expect(noDrinkDay7({ flag: 'none' })).toBe(false);
  });
  it('hides "Do it with a drink" in the same cases', () => {
    expect(hidesDrinkOption({ flag: 'none', redo: true })).toBe(true);
    expect(hidesDrinkOption({ flag: 'none' })).toBe(false);
  });
  it('skips the diary on Day 6 and Day 7 of a redo only', () => {
    expect(skipsDiary(6, true)).toBe(true);
    expect(skipsDiary(7, true)).toBe(true);
    expect(skipsDiary(5, true)).toBe(false);
    expect(skipsDiary(6, false)).toBe(false);
    expect(skipsDiary(6)).toBe(false);
  });
});

describe('diary safety rules D.5 to D.7', () => {
  const e = (o: Partial<Parameters<typeof d5Triggered>[0]> = {}) => ({ loggedAt: 0, drank: true, count: 3, ...o });

  it('D.5 fires on shaking, a morning drink, or 10 or more drinks', () => {
    expect(d5Triggered(e({ morningFlags: ['shakes'] }))).toBe(true);
    expect(d5Triggered(e({ morningFlags: ['morning_drink'] }))).toBe(true);
    expect(d5Triggered(e({ count: 10 }))).toBe(true);
    expect(d5Triggered(e({ count: 9, morningFlags: ['headache'] }))).toBe(false);
    expect(d5Triggered(e({ count: 31 }))).toBe(true);
  });
  it('D.6 needs Day 4 or later and more than 1.5 times the normal amount', () => {
    // 21 a week, 4 days since Day 0: normal is 12, limit 18.
    const base = { drinksPerWeek: 21, daysSinceDay0: 4 };
    expect(d6Triggered({ ...base, day: 3, diaryDrinks: 40 })).toBe(false);
    expect(d6Triggered({ ...base, day: 4, diaryDrinks: 18 })).toBe(false);
    expect(d6Triggered({ ...base, day: 4, diaryDrinks: 19 })).toBe(true);
  });
  it('D.7 needs a morning mood of 2 or lower twice in a row', () => {
    expect(d7Triggered([e({ moodMorning: 2 }), e({ moodMorning: 1 })])).toBe(true);
    expect(d7Triggered([e({ moodMorning: 5 }), e({ moodMorning: 1 })])).toBe(false);
    expect(d7Triggered([e({ moodMorning: 1 }), e({ moodMorning: 3 })])).toBe(false);
    expect(d7Triggered([e({ moodMorning: 1 })])).toBe(false);
  });
  it('D.7 repeats no more than once every 7 days', () => {
    const day = 24 * 3600e3;
    expect(d7Allowed(undefined, 0)).toBe(true);
    expect(d7Allowed(0, 6 * day)).toBe(false);
    expect(d7Allowed(0, 7 * day)).toBe(true);
  });
  it('picks the first matching reply in the order of the copy', () => {
    const base = { day: 5, drinksPerWeek: 7, daysSinceDay0: 5, now: 0 };
    expect(diaryNext({ ...base, entries: [e({ morningFlags: ['shakes'], moodMorning: 1 })] })).toBe('D5');
    expect(diaryNext({ ...base, d5Shown: true, entries: [e({ count: 8 })] })).toBe('D6');
    expect(diaryNext({ ...base, d5Shown: true, d6Shown: true, entries: [e({ count: 1, moodMorning: 2 }), e({ count: 1, moodMorning: 1 })] })).toBe('D7');
    expect(diaryNext({ ...base, entries: [e({ count: 1, moodMorning: 4 })], moodBefore: 8 })).toBe('gap');
    expect(diaryNext({ ...base, entries: [e({ count: 1, moodMorning: 8 })], moodBefore: 6 })).toBe('saved');
  });
  it('safety rule 5: the cut-down pattern catches "drink less"', () => {
    expect(COUNTS_AS_CUT_DOWN_PROMPT.test('Try to drink less this week')).toBe(true);
    expect(COUNTS_AS_CUT_DOWN_PROMPT.test('Keep things as they are this week.')).toBe(false);
  });
});
