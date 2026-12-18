import { app } from '@/content';

import { activeSteps, DAYS, dayMinutes, HOOK_STEPS, resumeIndex, stepContext } from './steps';

describe('lesson steps', () => {
  it('has a Today card for every day', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6, 7] as const) {
      expect(app.dayCards.find((c) => c.day === d)).toBeDefined();
      expect(DAYS[d].length).toBeGreaterThan(2);
    }
  });

  it('keeps Days 1 to 7 within the 35 minute budget from exercises_v2.md (plus video time)', () => {
    for (const d of [1, 2, 3, 4, 5, 6, 7] as const) {
      expect(dayMinutes(d)).toBeLessThanOrEqual(35);
    }
  });

  it('ends every day with its completion screen (Day 7 with the safety and tonight cards after it)', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6] as const) expect(DAYS[d][DAYS[d].length - 1].kind).toBe('complete');
    expect(DAYS[7].map((s) => s.kind).slice(-5)).toEqual(['celebration', 'staySafe', 'plan24', 'doctorCard', 'tonight']);
  });

  it('places the exercises where exercises_integration_v2.md says', () => {
    const kinds = (d: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7) => DAYS[d].map((s) => s.kind);
    expect(kinds(0).slice(6, 9)).toEqual(['why', 'importance', 'numbers']);
    expect(kinds(0).slice(-3)).toEqual(['contact', 'diarySetup', 'complete']);
    expect(kinds(1).slice(0, 3)).toEqual(['readyCheck', 'diary', 'taskCheck']);
    expect(kinds(1).slice(-3)).toEqual(['cards', 'triggerMap', 'complete']);
    expect(kinds(2).slice(-4)).toEqual(['video', 'scaleDay2', 'beliefTest', 'complete']);
    expect(kinds(3).slice(-4)).toEqual(['worry', 'bodyPeople', 'tryWords', 'complete']);
    expect(kinds(4).slice(-4)).toEqual(['video', 'alcoholFreeHome', 'tryWords', 'complete']);
    expect(kinds(5).slice(-6)).toEqual(['sayNo', 'whyAsk', 'situations', 'ifThen', 'tryWords', 'complete']);
    expect(kinds(6).slice(-8)).toEqual(['cards', 'firstEvening', 'firstWeeks', 'medicineHelps', 'record', 'tryWords', 'confirmDay7', 'complete']);
    expect(kinds(6).indexOf('giveUp')).toBeLessThan(kinds(6).indexOf('video'));
    expect(kinds(7).slice(4, 7)).toEqual(['getReady', 'reasons', 'day0Words']);
    expect(kinds(7).slice(2, 4)).toEqual(['beforeStart', 'quickCheck']);
    expect(kinds(7).slice(7, 10)).toEqual(['video', 'pourAway', 'promise']);
  });

  it('opens Day 5 with the diary, the check-in and then the 5.0 video before 5.1', () => {
    expect(DAYS[5].slice(0, 4).map((x) => x.kind)).toEqual(['diary', 'taskCheck', 'video', 'cards']);
    expect(DAYS[5][2]).toMatchObject({ id: '5.0c', ref: 'firstNo' });
  });

  it('skips the diary and task check-in on a redo, Day 3 check-in for pregnancy, and an empty 7.2b', () => {
    const kinds = (d: 3 | 6 | 7, ctx: Parameters<typeof activeSteps>[1]) => activeSteps(d, ctx).map((s) => s.kind);
    expect(kinds(6, { redo: true })).not.toContain('diary');
    expect(kinds(6, { redo: true })).not.toContain('taskCheck');
    expect(kinds(6, true)).not.toContain('taskCheck');
    expect(kinds(7, {})).not.toContain('day0Words');
    expect(kinds(7, { hasDay0Words: true })).toContain('day0Words');
    expect(kinds(3, { pregnancy: 'pregnant_stop_now' })).not.toContain('taskCheck');
    expect(kinds(3, { pregnancy: 'pregnant_stop_now' })).toContain('diary');
    expect(stepContext({ readiness: { importanceReason: ' ' }, gains: { top: 'More time' } }).hasDay0Words).toBe(true);
    expect(stepContext({ readiness: {} }).hasDay0Words).toBe(false);
  });
});

describe('lesson resume', () => {
  it.each([-1, 2.5, Number.NaN, Infinity, DAYS[7].length])('starts at the safety check for an invalid index (%s)', (index) => {
    expect(resumeIndex(7, index)).toBe(0);
  });

  it('keeps a valid step', () => {
    expect(resumeIndex(7, 4)).toBe(4);
  });
});

describe('version 3 hook steps', () => {
  it('has every hook built', () => {
    expect(Object.values(HOOK_STEPS).every(Boolean)).toBe(true);
  });

  it('shows hooks only for the right users', () => {
    const k = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(0, ctx).map((s) => s.kind);
    expect(k({})).toContain('auditResult');
    expect(k({ hooks: { auditResult: false } })).not.toContain('auditResult');
    expect(k({ oldStop: true })).not.toContain('auditResult');
    expect(k({ route: 'safe' })).toContain('pickDay7');
    expect(k({ route: 'withdrawal' })).not.toContain('pickDay7');
    expect(k({ route: 'safe', pregnancy: 'trying_stop_now' })).not.toContain('pickDay7');
    expect(k({ alreadyStopped: true, route: 'safe' })).toContain('pickDay7');
    expect(k({})).toContain('healthNumbers'); // always
    expect(k({ route: 'withdrawal', pregnancy: 'pregnant_dependent' })).toContain('healthNumbers');
    expect(k({ hooks: { normsCard: true } })).not.toContain('normsCard'); // feature.normsCard is off
    const six = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(6, ctx).map((s) => s.kind);
    expect(six({ route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' } })).toContain('confirmDay7');
    expect(six({ route: 'withdrawal' })).not.toContain('confirmDay7');
    expect(six({ route: 'safe', redo: true })).not.toContain('confirmDay7');
    expect(six({ route: 'safe' })).toContain('confirmDay7');
  });

  it('shows 7.1a to the users who can move Day 7', () => {
    const seven = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(7, ctx).map((s) => s.kind);
    expect(seven({ route: 'safe' })).toContain('quickCheck');
    expect(seven({ route: 'check' })).toContain('quickCheck');
    expect(seven({ route: 'safe', alreadyStopped: true })).toContain('quickCheck');
    expect(seven({ route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' } })).toContain('quickCheck');
    expect(seven({ route: 'withdrawal', doctorPlan: { outcome: 'taper' } })).not.toContain('quickCheck');
    expect(seven({ route: 'medicine' })).not.toContain('quickCheck');
    expect(seven({ route: 'safe', pregnancy: 'bf_stop_now' })).not.toContain('quickCheck');
    expect(seven({ route: 'safe', redo: true })).not.toContain('quickCheck');
  });

  it('shows 7.3b to everyone, after the video and before the promise', () => {
    const seven = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(7, ctx).map((s) => s.kind);
    for (const ctx of [{ route: 'safe' }, { route: 'medicine' }, { route: 'safe', pregnancy: 'pregnant_stop_now' }, { redo: true }, { alreadyStopped: true }] as const) {
      const list = seven(ctx);
      expect(list.indexOf('pourAway')).toBe(list.indexOf('promise') - 1);
    }
  });

  it('reads the 0.6r gate from the stored answers', () => {
    const base = { readiness: {}, audit: { score: 5 }, numbers: { drinksPerWeek: 30 } };
    expect(stepContext(base).normsOk).toBe(true);
    expect(stepContext({ ...base, audit: { score: 2 } }).normsOk).toBe(false);
    expect(stepContext({ ...base, numbers: { drinksPerWeek: 2 } }).normsOk).toBe(false);
    expect(stepContext({ ...base, alreadyStopped: true }).normsOk).toBe(false);
    expect(stepContext({ readiness: {} }).normsOk).toBeUndefined();
  });
});

describe('version 3 lesson screens (Days 2 to 6)', () => {
  const kinds = (d: 2 | 3 | 4 | 5 | 6, ctx: Parameters<typeof activeSteps>[1]) => activeSteps(d, ctx).map((s) => s.kind);

  it('shows 6.3f only for AUDIT-C 5 or more, a dependence route or D.5', () => {
    const ctx = (s: Parameters<typeof stepContext>[0], route?: 'safe' | 'withdrawal' | 'medicine' | 'check') => stepContext(s, undefined, { route });
    const base = { readiness: {} };
    expect(kinds(6, ctx({ ...base, audit: { score: 4 } }, 'safe'))).not.toContain('medicineHelps');
    expect(kinds(6, ctx({ ...base, audit: { score: 5 } }, 'safe'))).toContain('medicineHelps');
    expect(kinds(6, ctx(base, 'withdrawal'))).toContain('medicineHelps');
    expect(kinds(6, ctx(base, 'medicine'))).toContain('medicineHelps');
    expect(kinds(6, ctx({ ...base, diaryFlags: { d5Shown: true } }, 'check'))).toContain('medicineHelps');
    // 6.3e shows for everyone, once: a redo after a slip skips both.
    expect(kinds(6, ctx(base, 'safe'))).toContain('firstWeeks');
    expect(kinds(6, { ...ctx({ ...base, audit: { score: 9 } }, 'withdrawal'), redo: true })).not.toEqual(expect.arrayContaining(['firstWeeks']));
    expect(kinds(6, { redo: true, medicineHelps: true })).not.toContain('medicineHelps');
  });

  it('adds Try the words to Days 3 to 6 and Your scale to Day 2 for every route and flag', () => {
    for (const pregnancy of [undefined, 'pregnant_stop_now', 'bf_dependent'] as const) {
      expect(kinds(2, { pregnancy })).toContain('scaleDay2');
      for (const d of [3, 4, 5, 6] as const) expect(kinds(d, { pregnancy, alreadyStopped: pregnancy === undefined })).toContain('tryWords');
    }
  });
});
