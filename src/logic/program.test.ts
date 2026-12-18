import { DAY_GAP_MS, currentDay, dayStatus, daysDone, isDay7Locked, redoDays6And7, timeUntil, type ProgramState } from './program';
import { HOUR } from './time';

const T0 = Date.UTC(2026, 11, 1, 9, 0);
const base = (over: Partial<ProgramState> = {}): ProgramState => ({
  completedAt: {},
  route: 'safe',
  ...over,
});
const allDone = (upTo: number) =>
  Object.fromEntries(Array.from({ length: upTo + 1 }, (_, d) => [d, T0 + d * DAY_GAP_MS])) as ProgramState['completedAt'];

describe('day opening rule (12 hours)', () => {
  it('Day 0 is open from the start', () => {
    expect(dayStatus(0, base(), T0)).toEqual({ kind: 'open', since: 0 });
  });

  it('Day 1 is blocked until Day 0 is done', () => {
    expect(dayStatus(1, base(), T0)).toEqual({ kind: 'blocked' });
  });

  it('Day 1 waits 12 hours after Day 0 is done', () => {
    const s = base({ completedAt: { 0: T0 } });
    expect(dayStatus(1, s, T0 + 11 * HOUR)).toEqual({ kind: 'waiting', opensAt: T0 + 12 * HOUR });
    expect(dayStatus(1, s, T0 + 12 * HOUR - 1).kind).toBe('waiting');
    expect(dayStatus(1, s, T0 + 12 * HOUR)).toEqual({ kind: 'open', since: T0 + 12 * HOUR });
  });

  it('counts from when the previous day was done, not from when it opened', () => {
    const s = base({ completedAt: { 0: T0, 1: T0 + 40 * HOUR } });
    expect(dayStatus(2, s, T0 + 51 * HOUR).kind).toBe('waiting');
    expect(dayStatus(2, s, T0 + 52 * HOUR).kind).toBe('open');
  });

  it('reports done days with their time', () => {
    expect(dayStatus(0, base({ completedAt: { 0: T0 } }), T0)).toEqual({ kind: 'done', at: T0 });
  });

  it('finds the current day and counts days done (Day 0 not counted)', () => {
    const s = base({ completedAt: allDone(2) });
    expect(currentDay(s)).toBe(3);
    expect(daysDone(s)).toBe(2);
    expect(currentDay(base({ completedAt: allDone(7) }))).toBeNull();
  });

  it('formats the wait as hours and minutes, rounding minutes up', () => {
    expect(timeUntil(T0 + 5 * HOUR + 30 * 60_000 + 1, T0)).toEqual({ hours: 5, minutes: 31 });
    expect(timeUntil(T0 - 1, T0)).toEqual({ hours: 0, minutes: 0 });
  });
});

describe('Day 7 lock (version 3)', () => {
  const day6Done = allDone(6);
  const after = T0 + 7 * DAY_GAP_MS + 1;

  it('opens Day 7 12 hours after Day 6 for safe users without a date (V-1)', () => {
    expect(dayStatus(7, base({ completedAt: day6Done }), after).kind).toBe('open');
  });

  it('keeps Day 7 closed on the withdrawal and medicine routes until a 0.4b-plan outcome', () => {
    for (const route of ['withdrawal', 'medicine'] as const) {
      const s = base({ route, completedAt: day6Done });
      expect(isDay7Locked(s)).toBe(true);
      expect(dayStatus(7, s, after)).toEqual({ kind: 'doctorLocked', lock: 'doctorPlan' });
    }
  });

  it('opens Day 7 after "It\'s safe for me to stop on my own"', () => {
    const s = base({ route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' }, completedAt: day6Done });
    expect(dayStatus(7, s, after).kind).toBe('open');
  });

  it('still applies the 12-hour rule after an outcome', () => {
    const s = base({ route: 'withdrawal', doctorPlan: { outcome: 'safeAlone' }, completedAt: day6Done });
    expect(dayStatus(7, s, day6Done[6]! + HOUR).kind).toBe('waiting');
  });

  it('waits for 00:00 on plan.day7Date', () => {
    const date = new Date(T0 + 10 * 86_400_000);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const s = base({ completedAt: day6Done, day7Date: key });
    expect(dayStatus(7, s, after).kind).toBe('waiting');
  });

  it('does not lock Days 1 to 6 on a locked route', () => {
    const s = base({ route: 'withdrawal', completedAt: allDone(5) });
    expect(dayStatus(6, s, T0 + 100 * DAY_GAP_MS).kind).toBe('open');
  });

  it('shows Day 7 as blocked (not locked) before Day 6 is done', () => {
    expect(dayStatus(7, base({ route: 'withdrawal', completedAt: allDone(5) }), after)).toEqual({ kind: 'blocked' });
  });
});

describe('slip: redo Day 6 and Day 7', () => {
  it('opens Day 6 now and Day 7 12 hours after Day 6 is finished again', () => {
    const done = base({ completedAt: allDone(7) });
    const slipAt = T0 + 30 * DAY_GAP_MS;
    const redo = redoDays6And7(done, slipAt);
    expect(currentDay(redo)).toBe(6);
    expect(dayStatus(6, redo, slipAt)).toEqual({ kind: 'open', since: slipAt });
    expect(dayStatus(7, redo, slipAt).kind).toBe('blocked');
    expect(redo.redo).toBe(true);
    const day6Again = { ...redo, completedAt: { ...redo.completedAt, 6: slipAt + HOUR } };
    expect(dayStatus(7, day6Again, slipAt + 12 * HOUR).kind).toBe('waiting');
    expect(dayStatus(7, day6Again, slipAt + 13 * HOUR).kind).toBe('open');
  });
});
