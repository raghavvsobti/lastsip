import { devToolsEnabled, registerTap } from './dev-unlock';
import { dayStatus, type ProgramState } from './program';

describe('developer unlock gate', () => {
  it('is on only when EXPO_PUBLIC_DEV_TOOLS is "true"', () => {
    expect(devToolsEnabled('true')).toBe(true);
    expect(devToolsEnabled(' TRUE ')).toBe(true);
    expect(devToolsEnabled('false')).toBe(false);
    expect(devToolsEnabled('1')).toBe(false);
    expect(devToolsEnabled(undefined)).toBe(false);
  });

  it('triggers on the 5th tap within 3 seconds', () => {
    let taps: number[] = [];
    const results = [0, 500, 1000, 1500, 2000].map((t) => {
      const r = registerTap(taps, t);
      taps = r.taps;
      return r.triggered;
    });
    expect(results).toEqual([false, false, false, false, true]);
    expect(taps).toEqual([]);
  });

  it('does not trigger when the taps are spread over more than 3 seconds', () => {
    let taps: number[] = [];
    let triggered = false;
    for (const t of [0, 1000, 2000, 3000, 3500]) {
      const r = registerTap(taps, t);
      taps = r.taps;
      triggered ||= r.triggered;
    }
    expect(triggered).toBe(false);
    expect(taps).toEqual([1000, 2000, 3000, 3500]);
  });

  const base: ProgramState = { completedAt: { 0: 1000 }, route: 'withdrawal' };

  it('opens a waiting or blocked day it was used on', () => {
    expect(dayStatus(1, base, 2000).kind).toBe('waiting');
    expect(dayStatus(3, base, 2000).kind).toBe('blocked');
    expect(dayStatus(3, { ...base, devOpened: [3] }, 2000).kind).toBe('open');
  });

  it('never opens Day 7 for a withdrawal, medicine or _dependent user unless a 0.4b-plan outcome is set', () => {
    const allDone = { ...base, completedAt: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 } };
    expect(dayStatus(7, allDone, 10 ** 12).kind).toBe('doctorLocked');
    expect(dayStatus(7, { ...allDone, devOpened: [7] }, 10 ** 12).kind).toBe('doctorLocked');
    expect(dayStatus(7, { ...allDone, route: 'medicine', devOpened: [7] }, 10 ** 12).kind).toBe('doctorLocked');
    expect(dayStatus(7, { ...allDone, route: 'safe', pregnancy: 'bf_dependent', devOpened: [7] }, 10 ** 12).kind).toBe('doctorLocked');
    expect(dayStatus(7, { ...allDone, devOpened: [7], doctorPlan: { outcome: 'safeAlone' as const } }, 10 ** 12).kind).toBe('open');
  });

  it('never reopens a finished day', () => {
    expect(dayStatus(0, { ...base, devOpened: [0] }, 2000)).toEqual({ kind: 'done', at: 1000 });
  });
});
