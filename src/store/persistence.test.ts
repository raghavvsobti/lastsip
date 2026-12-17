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
