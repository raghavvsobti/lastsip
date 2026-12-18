import { actions } from './actions';
import { getState, resetState, setState } from './index';

afterEach(() => {
  jest.restoreAllMocks();
  resetState();
});

it('loads a save from before the Day 7 screens: no lines, no health numbers, no pour-away record', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(
      JSON.stringify({ consentAt: 5, reasons: ['family'], plan: { day7Date: '2026-12-14' }, promise: { signedAt: 1000, signature: 'M0 0', ownLine: 'Mine' }, freeSince: 1000 }),
    );
    const store = jest.requireActual<typeof import('./index')>('./index');
    const s = store.getState();
    expect(s.promise).toEqual({ signedAt: 1000, signature: 'M0 0', ownLine: 'Mine' });
    expect(s.promise?.lines).toBeUndefined();
    expect(s.health).toBeUndefined();
    expect(s.pourAway).toBeUndefined();
    expect(s.plan).toEqual({ day7Date: '2026-12-14' });
    expect(s.identity).toEqual([]);
  });
});

describe('7.4 promise', () => {
  const lines = ['I am a non-drinker from today.', 'I stop for my kids.', 'When the pull comes at 19:00, I will walk.', 'My slip plan.', ''];

  it('saves the edited lines and the slip line, and starts the counter', () => {
    actions.signPromise('Own line', 'M0 0 L1 1 L2 2', { lines, slipPlan: lines[3], length: 'forever' });
    const p = getState().promise!;
    expect(p.lines).toEqual(lines);
    expect(p.slipPlan).toBe('My slip plan.');
    expect(p.length).toBe('forever');
    expect(p.day30Date).toBeUndefined();
    expect(getState().freeSince).toBe(p.signedAt);
  });

  it('stores the Day 30 date for a 30-day promise', () => {
    actions.signPromise(undefined, 'M0 0 L1 1 L2 2', { lines, slipPlan: lines[3], length: '30' });
    const p = getState().promise!;
    expect(p.length).toBe('30');
    expect(p.day30Date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(p.repeats30).toBe(0);
  });

  it('edits the slip plan from Tools, in both places', () => {
    actions.signPromise(undefined, 'M0 0 L1 1 L2 2', { lines, slipPlan: lines[3], length: 'forever' });
    actions.setSlipPlan('A new plan.');
    expect(getState().promise?.slipPlan).toBe('A new plan.');
    expect(getState().promise?.lines?.[3]).toBe('A new plan.');
  });

  it('edits the slip plan of a promise signed before lines were stored', () => {
    setState({ promise: { signedAt: 1, signature: 'x' } });
    actions.setSlipPlan('A new plan.');
    expect(getState().promise).toEqual({ signedAt: 1, signature: 'x', slipPlan: 'A new plan.' });
  });

  it('"Make it my promise for good" changes line 1 only', () => {
    actions.signPromise(undefined, 'M0 0 L1 1 L2 2', { lines: ['For the next 30 days, I live as a non-drinker.', ...lines.slice(1)], slipPlan: lines[3], length: '30' });
    actions.makePromiseForever('I am a non-drinker from today.');
    const p = getState().promise!;
    expect(p.length).toBe('forever');
    expect(p.lines).toEqual(lines);
    expect(p.day30Date).toBeUndefined();
  });

  it('repeats 30 days twice at most', () => {
    actions.signPromise(undefined, 'M0 0 L1 1 L2 2', { lines, slipPlan: lines[3], length: '30' });
    actions.repeatThirtyDays();
    actions.repeatThirtyDays();
    actions.repeatThirtyDays();
    expect(getState().promise?.repeats30).toBe(2);
  });
});

describe('0.6e health numbers', () => {
  it('saves what was filled in and keeps the booking reminder', () => {
    actions.remindToBook(12345);
    actions.saveHealth({ bp1: '120/80', ggt1: 30, date1: '2026-12-10' });
    expect(getState().health).toEqual({ bp1: '120/80', ggt1: 30, date1: '2026-12-10', remindBookAt: 12345 });
    actions.saveHealth({ ggt1: 40 });
    expect(getState().health?.bp1).toBeUndefined();
    expect(getState().health?.ggt1).toBe(40);
    expect(getState().health?.remindBookAt).toBe(12345);
  });
});

describe('Home "Keep it" and 7.3b', () => {
  it('remembers the date the "Move your Day 7?" card was dismissed for', () => {
    setState({ plan: { day7Date: '2026-12-14' } });
    actions.keepDay7('2026-12-14');
    expect(getState().plan).toEqual({ day7Date: '2026-12-14', keepDay7For: '2026-12-14' });
  });

  it('marks poured places as cleared and adds "Another place"; "Not mine" stays', () => {
    setState({ homePlaces: { places: [{ id: 'fridge', label: 'Fridge', cleared: false, clearedAt: null }, { id: 'car', label: 'Car', cleared: false, clearedAt: null }], todayPlace: '', newRoute: '', shoppingList: [] } });
    actions.pourAway(
      [
        { id: 'fridge', label: 'Fridge', cleared: true },
        { id: 'car', label: 'Car', cleared: false },
        { id: 'other-shed', label: 'Shed', cleared: true },
      ],
      true,
      false,
    );
    const places = getState().homePlaces!.places;
    expect(places.find((p) => p.id === 'fridge')?.cleared).toBe(true);
    expect(places.find((p) => p.id === 'car')?.cleared).toBe(false);
    expect(places.find((p) => p.id === 'other-shed')).toMatchObject({ label: 'Shed', cleared: true });
    expect(getState().pourAway).toMatchObject({ done: true, noneAtHome: false });
  });

  it('also writes plan24.cleared when the 24-hour plan exists', () => {
    setState({
      homePlaces: { places: [{ id: 'fridge', label: 'Fridge', cleared: false, clearedAt: null }], todayPlace: '', newRoute: '', shoppingList: [] },
      plan24: { supportName: 'Maya', addSupportToSos: false, cleared: ['car'], body: [], morningThing: '', knowsUnwellButton: false, savedAt: 1 },
    });
    actions.pourAway([{ id: 'fridge', label: 'Fridge', cleared: true }], true, true);
    expect(getState().plan24?.cleared.sort()).toEqual(['car', 'fridge']);
    expect(getState().pourAway?.noneAtHome).toBe(true);
  });
});

it('completing Day 7 stores courseFinishedAt once and a slip redo never clears it', () => {
  jest.isolateModules(() => {
    const store = jest.requireActual<typeof import('./index')>('./index');
    const { actions } = jest.requireActual<typeof import('./actions')>('./actions');
    store.setState({ consentAt: 5, program: { completedAt: { 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7 }, stepReached: {} } });
    expect(store.getState().program.courseFinishedAt).toBeUndefined();
    actions.completeDay(7);
    const at = store.getState().program.courseFinishedAt;
    expect(at).toBeDefined();
    actions.redoDays6And7();
    expect(store.getState().program.completedAt[7]).toBeUndefined();
    expect(store.getState().slipRedo).toBe(true);
    expect(store.getState().program.courseFinishedAt).toBe(at);
    actions.completeDay(6);
    actions.completeDay(7);
    expect(store.getState().program.courseFinishedAt).toBe(at);
  });
});
