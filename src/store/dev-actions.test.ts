import { dayStatus } from '@/logic/program';
import { daysFree } from '@/logic/streak';

import { programState } from './derived';
import { devActions } from './dev-actions';
import { getState, resetState, setState } from './index';

beforeEach(() => resetState());

describe('developer actions', () => {
  it('jumpTo opens the chosen day now, with earlier days done', () => {
    devActions.jumpTo(4);
    const p = programState(getState());
    expect(dayStatus(4, p, Date.now()).kind).toBe('open');
    expect(dayStatus(3, p, Date.now()).kind).toBe('done');
    expect(dayStatus(5, p, Date.now()).kind).toBe('blocked');
  });

  it('passWait makes the waiting day open', () => {
    setState({ program: { completedAt: { 0: Date.now() }, stepReached: {} } });
    expect(dayStatus(1, programState(getState()), Date.now()).kind).toBe('waiting');
    devActions.passWait();
    expect(dayStatus(1, programState(getState()), Date.now()).kind).toBe('open');
  });

  it('openDay opens a single locked day', () => {
    devActions.openDay(3);
    expect(dayStatus(3, programState(getState()), Date.now()).kind).toBe('open');
  });

  it.each([0, 3, 7, 30, 90])('fakeDaysFree(%i) sets the counter and finishes the program', (n) => {
    devActions.fakeDaysFree(n);
    const s = getState();
    expect(daysFree(s, Date.now())).toBe(n);
    expect(s.program.completedAt[7]).toBeDefined();
  });

  it('resetProgress keeps onboarding but clears days and counters', () => {
    setState({ consentAt: 1, reasons: ['my kids'], freeSince: 5, program: { completedAt: { 0: 1, 1: 2 }, stepReached: {} } });
    devActions.resetProgress();
    const s = getState();
    expect(s.consentAt).toBe(1);
    expect(s.reasons).toEqual(['my kids']);
    expect(s.freeSince).toBeUndefined();
    expect(s.program.completedAt).toEqual({ 0: 1 });
  });

  it('clearOnboarding wipes everything', () => {
    setState({ consentAt: 1 });
    devActions.clearOnboarding();
    expect(getState().consentAt).toBeUndefined();
  });
});
