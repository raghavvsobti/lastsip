import { app } from '@/content';

import { activeSteps, DAYS, dayMinutes, resumeIndex, stepContext } from './steps';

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
    expect(kinds(2).slice(-3)).toEqual(['video', 'beliefTest', 'complete']);
    expect(kinds(3).slice(-3)).toEqual(['worry', 'bodyPeople', 'complete']);
    expect(kinds(4).slice(-3)).toEqual(['video', 'alcoholFreeHome', 'complete']);
    expect(kinds(5).slice(-3)).toEqual(['situations', 'ifThen', 'complete']);
    expect(kinds(6).slice(-5)).toEqual(['cards', 'firstEvening', 'record', 'confirmDay7', 'complete']);
    expect(kinds(7).slice(4, 7)).toEqual(['reasons', 'day0Words', 'video']);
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
  it('hides unbuilt hooks, and shows built ones only for the right users', () => {
    const k = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(0, ctx).map((s) => s.kind);
    expect(k({})).not.toContain('auditResult');
    expect(k({ hooks: { auditResult: true } })).toContain('auditResult');
    expect(k({ hooks: { auditResult: true }, oldStop: true })).not.toContain('auditResult');
    expect(k({ hooks: { pickDay7: true }, route: 'safe' })).toContain('pickDay7');
    expect(k({ hooks: { pickDay7: true }, route: 'withdrawal' })).not.toContain('pickDay7');
    expect(k({ hooks: { pickDay7: true }, route: 'safe', pregnancy: 'trying_stop_now' })).not.toContain('pickDay7');
    expect(k({ hooks: { normsCard: true } })).not.toContain('normsCard'); // feature.normsCard is off
    const six = (ctx: Parameters<typeof activeSteps>[1]) => activeSteps(6, ctx).map((s) => s.kind);
    expect(six({ hooks: { confirmDay7: true }, route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' } })).toContain('confirmDay7');
    expect(six({ hooks: { confirmDay7: true }, route: 'safe', redo: true })).not.toContain('confirmDay7');
  });
});
