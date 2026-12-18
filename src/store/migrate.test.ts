/** Saves from before version 3 still load, with every new field defaulted. */
import { legacyDependence, mapLegacyAnswers, migrateDoctorPlan, migrateMood } from './migrate';

const OLD_SAVE = {
  consentAt: 1,
  version: 1,
  audit: { answers: [3, 1, 0], score: 4 },
  safety: [false, false, false, true, false, false, true, false, false],
  route: 'doctor',
  mood: { answers: [2, 1], score: 3, at: 5 },
  doctor: { seenAt: 10, planConfirmedAt: 11, remindLaterAt: 9 },
  program: { completedAt: { 0: 1 } },
  numbers: { drinksPerWeek: 10, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
};

function loadSave(raw: unknown) {
  let state: import('./state').AppState | undefined;
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(JSON.stringify(raw));
    const store = jest.requireActual<typeof import('./index')>('./index');
    state = store.getState();
  });
  return state!;
}

afterEach(() => jest.restoreAllMocks());

it('loads a version 2 save with defaults for every new field', () => {
  const s = loadSave(OLD_SAVE);
  expect(s.consentAt).toBe(1);
  expect((s as unknown as { route?: unknown }).route).toBeUndefined();
  // Old Q4 was a dependence question (keeps withdrawal) and sets sleep.hardWithout; old Q7 maps to pregnant.
  expect(s.safety).toMatchObject({ route: 'withdrawal', baby: 'pregnant', babyDependent: true, legacyDependence: true });
  expect(s.sleep?.hardWithout).toBe(true);
  expect(s.mood).toMatchObject({ phq2: 3, gad2: 0, suicideAnswer: 'not_asked', recheckFreeDay: 28 });
  expect(s.doctorPlan).toEqual({ outcome: 'safeAlone', at: 11, talkedAt: 10 });
  expect(s.doctor.remindLaterCount).toBe(1);
  expect(s.plan).toEqual({});
  expect(s.bodyChecks).toEqual([]);
  expect(s.slipLowAt).toEqual([]);
  expect(s.identity).toEqual([]);
  expect(s.myLines).toEqual([]);
  expect(s.seenCards).toBeUndefined();
  expect(s.scale).toBeUndefined();
  expect(s.gainsWeights).toBeUndefined();
  expect(s.goodThingsDaily).toEqual([]);
  expect(s.recheck).toEqual([]);
  expect(s.firsts).toEqual([]);
  expect(s.values).toEqual([]);
  expect(s.alreadyStopped).toBeUndefined();
});

it('re-runs an old "other" save with only the pregnancy answer: safe + pregnant_stop_now', () => {
  const s = loadSave({ ...OLD_SAVE, safety: [false, false, false, false, false, false, true, false, false] });
  expect(s.safety).toMatchObject({ route: 'safe', baby: 'pregnant', babyDependent: false });
  expect(s.sleep?.hardWithout).toBeUndefined();
});

it('keeps the old dependence route as withdrawal', () => {
  const s = loadSave({ ...OLD_SAVE, audit: { answers: [4, 4, 4], score: 12 }, safety: Array(9).fill(false), doctor: {} });
  expect(s.safety).toMatchObject({ route: 'withdrawal', legacyDependence: true });
  expect(s.doctorPlan).toEqual({});
});

it('re-runs the old "other" route through the version 3 table (old Q8 is the medicine route)', () => {
  const s = loadSave({ ...OLD_SAVE, safety: [false, false, false, false, false, false, false, true, false], doctor: {} });
  expect(s.safety?.route).toBe('medicine');
});

it('loads a version 3 save unchanged', () => {
  const v3 = loadSave({ ...OLD_SAVE, safety: { answers: { s3: 'fine', s4: false, s5: false, s6: ['liver'], s7: [], s8: false, s8b: false, s9: false, s9b: 'notAsked' }, route: 'check', checkReasons: ['liver'], baby: 'none', babyDependent: false }, doctorPlan: { outcome: 'taper', date: '2027-01-02' }, plan: { day7Date: '2027-01-02' } });
  expect(v3.safety?.route).toBe('check');
  expect(v3.doctorPlan).toEqual({ outcome: 'taper', date: '2027-01-02' });
  expect(v3.plan.day7Date).toBe('2027-01-02');
});

describe('mapping helpers', () => {
  it('maps the old questions onto S1 to S9', () => {
    const a = mapLegacyAnswers([true, true, true, true, true, true, true, true, true]);
    expect(a).toMatchObject({ s1: true, s2: true, s3: 'notAsked', s4: true, s5: false, s6: ['liver', 'heart', 'mental'], s7: ['pregnant'], s8: true, s8b: false, s9: true, s9b: 'notAsked' });
  });
  it('uses the version 2 dependence rule', () => {
    expect(legacyDependence([1, 4, 0], Array(9).fill(false))).toBe(true);
    expect(legacyDependence([1, 0, 0], [true])).toBe(true);
    expect(legacyDependence([1, 0, 0], Array(9).fill(false))).toBe(false);
  });
  it('fills mood and doctor-plan defaults', () => {
    expect(migrateMood(undefined)).toBeUndefined();
    expect(migrateDoctorPlan(undefined, undefined)).toEqual({});
  });
});

describe('courseFinishedAt (once Day 7 is done, it stays done)', () => {
  it('is unset for an old save that has not finished Day 7', () => {
    expect(loadSave(OLD_SAVE).program.courseFinishedAt).toBeUndefined();
  });

  it('is set from completedAt[7] for an old save that finished Day 7', () => {
    const s = loadSave({ ...OLD_SAVE, program: { completedAt: { 0: 1, 6: 2, 7: 3 } } });
    expect(s.program.courseFinishedAt).toBe(3);
  });

  it('is set from freeSince for an old save mid-redo (Day 7 cleared, counter running)', () => {
    const s = loadSave({ ...OLD_SAVE, freeSince: 50, program: { completedAt: { 0: 1 }, day6ReopenedAt: 60 }, slipRedo: true });
    expect(s.program.courseFinishedAt).toBe(50);
  });

  it('keeps a stored value', () => {
    const s = loadSave({ ...OLD_SAVE, freeSince: 50, program: { completedAt: { 0: 1 }, courseFinishedAt: 7 } });
    expect(s.program.courseFinishedAt).toBe(7);
  });
});
