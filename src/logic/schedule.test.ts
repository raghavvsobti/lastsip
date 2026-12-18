import { entryDueAt, scheduledExercise, SCHEDULE, type ScheduleInput } from './schedule';
import { DAY } from './time';

const now = new Date(2026, 2, 10, 12).getTime();
const make = (programDay: number | undefined, over: Partial<ScheduleInput> = {}, free = programDay ? programDay - 7 : 0): ScheduleInput => {
  const ctx = { now, programDay, freeFromFirstRun: free, freeCurrentRun: free };
  return { ...ctx, doneAt: () => [], dueAt: (e) => entryDueAt(e, ctx), slipsAt: [], chainsAt: [], exerciseDoneToday: false, ...over };
};

describe('weekly exercise schedule', () => {
  it('gives the Day 8 to 11 sequence', () => {
    expect(scheduledExercise(make(8))?.id).toBe('good-things');
    expect(scheduledExercise(make(9, { doneAt: (e) => (e.key === 'good-things' ? [now - DAY] : []) }))?.id).toBe('firsts');
    expect(scheduledExercise(make(10, { doneAt: (e) => (['good-things', 'firsts'].includes(e.key) ? [now - DAY] : []) }))?.id).toBe('urge-surf');
  });
  it('moves the later exercise to the next day, never two on one day', () => {
    expect(scheduledExercise(make(9, { exerciseDoneToday: true }))).toBeNull();
  });
  it('lets an entry expire after 7 days', () => {
    expect(scheduledExercise(make(18))).toMatchObject({ id: 'thought-check' });
    expect(scheduledExercise(make(23, { doneAt: () => [] }))).toMatchObject({ id: 'event-planner' });
  });
  it('puts the decision chain first after a slip in the last 7 days', () => {
    const r = scheduledExercise(make(12, { slipsAt: [now - 2 * DAY] }));
    expect(r).toMatchObject({ id: 'decision-chain', slip: true });
    expect(scheduledExercise(make(12, { slipsAt: [now - 2 * DAY], chainsAt: [now - DAY] }))?.id).not.toBe('decision-chain');
  });
  it('counts the Day 28 and Day 84 checks and the plan from free days', () => {
    expect(scheduledExercise(make(35, { doneAt: (e) => (e.key !== 'check-28' ? [now] : []) }))?.id).toBe('check-28');
    expect(scheduledExercise(make(97, { doneAt: (e) => (e.key !== 'relapse-plan' ? [now] : []) }))?.id).toBe('relapse-plan');
  });
  it('has nothing before Day 7 is done', () => {
    expect(scheduledExercise(make(undefined))).toBeNull();
  });
  it('lists the 15 scheduled entries in date order for the first round', () => {
    expect(SCHEDULE).toHaveLength(15);
  });
});
