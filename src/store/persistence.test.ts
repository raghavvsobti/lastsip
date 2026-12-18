import { actions } from './actions';
import { getState, resetState, retryStorage, setState } from './index';
import { storage } from './storage';

const unavailable = () => { throw new Error('unavailable'); };

afterEach(() => {
  jest.restoreAllMocks();
  resetState();
});

it('retains the latest snapshot through a temporary SQLite write failure', () => {
  jest.spyOn(storage, 'save').mockImplementationOnce(unavailable).mockImplementationOnce(unavailable);
  setState({ consentAt: 1 });
  setState({ reasons: ['family'] });
  expect(getState().reasons).toEqual(['family']);
  retryStorage();
  expect(JSON.parse(storage.load()!)).toMatchObject({ consentAt: 1, reasons: ['family'] });
});

it('retries deleting files and SQLite before confirming deletion', () => {
  const done = jest.fn();
  const remove = jest.fn().mockImplementationOnce(unavailable);
  setState({ consentAt: 1 });
  jest.spyOn(storage, 'clear').mockImplementationOnce(unavailable);
  resetState(done, remove);
  expect(getState().consentAt).toBeUndefined();
  retryStorage();
  expect(done).not.toHaveBeenCalled();
  retryStorage();
  expect(done).toHaveBeenCalledTimes(1);
  expect(storage.load()).toBeNull();
});

it('never overwrites data during a failed startup read', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockImplementationOnce(unavailable).mockReturnValue('{"consentAt":1,"reasons":null,"program":{"completedAt":null}}');
    const save = jest.spyOn(local.storage, 'save');
    const store = jest.requireActual<typeof import('./index')>('./index');
    store.setState({ consentAt: 2 });
    expect(save).not.toHaveBeenCalled();
    store.retryStorage();
    expect(store.getState()).toMatchObject({ consentAt: 1, reasons: [], program: { completedAt: {} } });
  });
});

it('corrects the latest slip without restarting the counter or losing earlier slips', () => {
  actions.logSlip(0);
  actions.logSlip(1);
  const before = getState();
  actions.updateSlipAmount(2);
  expect(getState()).toEqual({ ...before, slips: [before.slips[0], { ...before.slips[1], amount: 2 }] });
});

it('loads a save from before the exercises with every new field defaulted', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    // An old save: no exercise fields at all, plus a few malformed ones.
    jest.spyOn(local.storage, 'load').mockReturnValue(
      JSON.stringify({ consentAt: 1, reasons: ['kids'], program: { completedAt: { 0: 1 }, stepReached: {} }, triggerMap: null, readiness: 'x', evening: { slots: null } }),
    );
    const store = jest.requireActual<typeof import('./index')>('./index');
    const s = store.getState();
    expect(s.reasons).toEqual(['kids']);
    expect(s.readiness).toEqual({ helpChips: [] });
    expect(s.diaryReminderOn).toBe(true);
    expect(s.tasks).toEqual({});
    expect(s.triggerMap).toEqual([]);
    expect(s.evening).toEqual({ slots: [], windDown: [], setUp: [] });
    for (const key of ['urgeWait', 'worries', 'bodyCheck', 'plans', 'events', 'urgeSurf', 'sleepLog', 'thoughts', 'interests', 'goodThings', 'chains', 'problems', 'proudest', 'skipped', 'readinessHistory'] as const) {
      expect(s[key]).toEqual([]);
    }
    expect(s.doctorCard).toEqual({});
    expect(s.sleepRules).toEqual({});
    expect(s.beliefTest).toBeUndefined();
    expect(s.plan24).toBeUndefined();
  });
});

it('keeps saved exercise data through a reload', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(
      JSON.stringify({ consentAt: 1, diaryReminderOn: false, readiness: { importance: 7, helpChips: ['doctor'] }, triggerMap: [{ id: 'a', label: 'a', strength: 5, rank: 1, source: 'day1' }] }),
    );
    const store = jest.requireActual<typeof import('./index')>('./index');
    const s = store.getState();
    expect(s.diaryReminderOn).toBe(false);
    expect(s.readiness).toEqual({ importance: 7, helpChips: ['doctor'] });
    expect(s.triggerMap[0]).toMatchObject({ label: 'a', when: [], feeling: [], next: [] });
  });
});

it('loads a save from before the after-Day-7 work: new lists default, new optional fields stay unset, and saved ones survive', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(
      JSON.stringify({ consentAt: 1, program: { completedAt: { 7: 5 }, stepReached: {} }, goodThingsDaily: null, recheck: null, firsts: null, values: null }),
    );
    const store = jest.requireActual<typeof import('./index')>('./index');
    const s = store.getState();
    expect(s.goodThingsDaily).toEqual([]);
    expect(s.recheck).toEqual([]);
    expect(s.firsts).toEqual([]);
    expect(s.values).toEqual([]);
    for (const k of ['checkinFrequency', 'checkinDailyUntil', 'slipLastAt', 'slipResumeAt', 'checkDone', 'monthlyShown', 'homeCardsDone', 'identityLine', 'bigDayKit', 'relapsePlan', 'anniversaryPlan', 'datingTips', 'guideInvite', 'mentorInvite', 'afDrinksSeen', 'lastSosAt', 'morningScriptAfter14', 'firstWeekendMorning'] as const) {
      expect(s[k]).toBeUndefined();
    }
  });
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(
      JSON.stringify({ consentAt: 1, program: { completedAt: {}, stepReached: {} }, checkinFrequency: 'weekly', identityLine: 'swims', checkDone: { d28: 9 }, recheck: [{ phq2: 1, gad2: 1, auditC: 0, at: 1, source: 'day28' }] }),
    );
    const store = jest.requireActual<typeof import('./index')>('./index');
    expect(store.getState()).toMatchObject({ checkinFrequency: 'weekly', identityLine: 'swims', checkDone: { d28: 9 }, recheck: [{ source: 'day28' }] });
  });
});

it('loads old saves with no community requests', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(JSON.stringify({ consentAt: 1 }));
    const store = jest.requireActual<typeof import('./index')>('./index');
    expect(store.getState().communityRequests).toEqual([]);
  });
});

it('keeps saved community requests and drops damaged ones', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    const good = { id: 'a', name: 'S', phone: '+971501234567', country: 'AE', group: 'men', startWeek: 2, requestedAt: 5, status: 'requested', syncedAt: null };
    jest.spyOn(local.storage, 'load').mockReturnValue(JSON.stringify({ consentAt: 1, communityRequests: [good, { id: 'bad' }, null] }));
    const store = jest.requireActual<typeof import('./index')>('./index');
    expect(store.getState().communityRequests).toEqual([good]);
  });
});
