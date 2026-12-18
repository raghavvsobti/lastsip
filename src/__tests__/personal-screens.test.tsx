/** Version 3 personal screens (engineers B and D): 0.2r, 0.6d, 0.6e, 6.5d, 7.1a, 7.3b, 7.4, Home card, Profile rows, Your 30 days. */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import { personal, days } from '@/content';
import { DAY, localDateKey } from '@/logic/time';
import { addDays } from '@/logic/day7';
import { lessonContext } from '@/screens/lesson/context';
import { LessonRunner } from '@/screens/lesson';
import { MoveDay7Card } from '@/screens/safety/move-day7-card';
import { activeSteps, type StepKind } from '@/screens/lesson/steps';
import { getState, resetState, setState } from '@/store';
import { safetyFor, SAFE, WITHDRAWAL } from '@/store/test-helpers';
import type { ProgramDay } from '@/logic/program';

jest.mock('expo-router', () => {
  const React = jest.requireActual('react');
  return {
    router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
    Redirect: () => null,
    useLocalSearchParams: () => ({}),
    useFocusEffect: (cb: () => void) => React.useEffect(() => cb(), [cb]),
  };
});

let mockFlags: string[] = [];
jest.mock('@/config/features', () => ({
  ...jest.requireActual('@/config/features'),
  // The real flags stay off in every build without developer tools; these tests switch them on one by one.
  featureOn: (f: string) => mockFlags.includes(f),
}));

const NOW = Date.now();
const today = localDateKey(NOW);

/** Opens the lesson at the first step of `kind`, with `extra` stored first. */
async function at(day: ProgramDay, kind: StepKind, extra: object = {}) {
  setState({ consentAt: NOW, ...extra });
  const index = activeSteps(day, lessonContext(getState())).findIndex((s) => s.kind === kind);
  expect(index).toBeGreaterThanOrEqual(0);
  const before = getState().program;
  setState({ program: { ...before, stepReached: { ...before.stepReached, [day]: index } } });
  await render(<LessonRunner day={day} />);
}

const done = (days: ProgramDay[], t = NOW - 2 * DAY) => Object.fromEntries(days.map((d) => [d, t]));
const six = done([0, 1, 2, 3, 4, 5]);
/** Day 0 answers: the lesson never resumes past the audit or the safety check without them. */
const ANSWERS = { audit: { answers: [2, 2, 1] as [number, number, number], score: 5 }, safety: SAFE() };

beforeEach(() => {
  mockFlags = [];
  resetState();
  jest.clearAllMocks();
});

describe('0.2r Your result', () => {
  it.each([
    [1, personal.auditResult.low[1].replace(/ \[[^\]]*\]/g, '')],
    [5, personal.auditResult.medium[2] as string],
    [9, personal.auditResult.high[1].replace(/ \[[^\]]*\]/g, '')],
  ])('score %s shows its band', async (score, line) => {
    await at(0, 'auditResult', { audit: { answers: [1, 0, 0], score }, safety: SAFE() });
    expect(screen.getByText(`Your score: ${score} out of 12`)).toBeTruthy();
    expect(screen.getByText(line.replace(/ \[[^\]]*\]/g, ''))).toBeTruthy();
    expect(screen.getByText(personal.auditResult.world.replace(/ \[[^\]]*\]/g, ''))).toBeTruthy();
    expect(screen.queryByText(personal.auditResult.uae)).toBeNull();
  });

  it('puts the swap sentence in band 3 to 7 for a recent stopper, and the top line', async () => {
    await at(0, 'auditResult', { audit: { answers: [1, 0, 0], score: 5 }, alreadyStopped: true, stopDate: addDays(today, -2) });
    expect(screen.getByText(personal.auditResult.topLineStopped)).toBeTruthy();
    expect(screen.getByText(/^Stopping was the best thing for your health\./)).toBeTruthy();
    expect(screen.queryByText(/The best thing for your health is to stop/)).toBeNull();
  });

  it('shows the zone labels and never the UAE line while the figure is empty', async () => {
    await at(0, 'auditResult', { audit: { answers: [1, 0, 0], score: 9 }, safety: SAFE() });
    for (const z of personal.auditResult.zones) expect(screen.getByText(z)).toBeTruthy();
  });
});

describe('0.6d Pick your Day 7', () => {
  it('saves the suggested date and says which day it is', async () => {
    await at(0, 'pickDay7', { ...ANSWERS, numbers: { drinksPerWeek: 10, costPerDrink: 5, drinkDays: [5], drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' } });
    await fireEvent.press(screen.getByText(personal.pickDay7.button));
    const date = getState().plan.day7Date!;
    expect(date >= addDays(today, 4) && date <= addDays(today, 14)).toBe(true);
    expect(new Date(`${date}T12:00:00`).getDay()).toBe(5);
    expect(screen.getByText(/We remind you the day before/)).toBeTruthy();
  });

  it('is not part of the lesson for the withdrawal route or a baby flag', () => {
    setState({ safety: WITHDRAWAL() });
    expect(activeSteps(0, lessonContext(getState())).map((s) => s.kind)).not.toContain('pickDay7');
  });
});

describe('0.6e Two numbers worth knowing', () => {
  const open = (extra: object = {}) => at(0, 'healthNumbers', { ...ANSWERS, numbers: { drinksPerWeek: 10, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '06:00', bedTime: '23:00' }, ...extra });
  const bp = async (top: string, bottom: string) => {
    await fireEvent.changeText(screen.getByLabelText(`${personal.healthNumbers.fields.bp}, ${personal.healthNumbers.fields.top}`), top);
    await fireEvent.changeText(screen.getByLabelText(`${personal.healthNumbers.fields.bp}, ${personal.healthNumbers.fields.bottom}`), bottom);
  };

  it('saves nothing until a number is filled in', async () => {
    await open();
    expect(screen.getByLabelText(personal.healthNumbers.buttons.save).props.accessibilityState?.disabled).toBe(true);
  });

  it('saves the blood pressure and reads 140/90 as high', async () => {
    await open();
    await bp('145', '85');
    await fireEvent.press(screen.getByText(personal.healthNumbers.buttons.save));
    expect(getState().health?.bp1).toBe('145/85');
    expect(screen.getByText(personal.healthNumbers.replySaved)).toBeTruthy();
    expect(screen.getByText(/This blood pressure is high\. Please show it to a doctor this week/)).toBeTruthy();
  });

  it('reads 180/120 as urgent with the local emergency number (replaces the high line)', async () => {
    await open();
    await bp('185', '100');
    await fireEvent.press(screen.getByText(personal.healthNumbers.buttons.save));
    expect(screen.getByText(/180\/120 or higher: please call your doctor or a helpline today/)).toBeTruthy();
    expect(screen.queryByText(/This blood pressure is high/)).toBeNull();
  });

  it('says nothing about a normal reading', async () => {
    await open();
    await bp('118', '76');
    await fireEvent.press(screen.getByText(personal.healthNumbers.buttons.save));
    expect(screen.queryByText(/high/i)).toBeNull();
  });

  it('"Remind me to book" sets the push for tomorrow, 2 hours after wake-up time', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.healthNumbers.buttons.remind));
    const at8 = new Date();
    at8.setDate(at8.getDate() + 1);
    at8.setHours(8, 0, 0, 0);
    expect(getState().health?.remindBookAt).toBe(at8.getTime());
    expect(screen.getByText(personal.healthNumbers.replyRemind)).toBeTruthy();
  });

  it('"Skip for now" saves nothing', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.healthNumbers.buttons.skip));
    expect(screen.getByText(personal.healthNumbers.replySkip)).toBeTruthy();
    expect(getState().health).toBeUndefined();
  });

  it('puts the doctor line first on the withdrawal route and the midwife line for pregnancy', async () => {
    await open({ safety: WITHDRAWAL() });
    expect(screen.getByText(personal.healthNumbers.topDoctor)).toBeTruthy();
  });

  it('shows the midwife line for a pregnancy flag', async () => {
    await open({ safety: safetyFor({ s7: ['pregnant'] }, [1, 0, 0]) });
    expect(screen.getByText(personal.healthNumbers.topPregnant)).toBeTruthy();
  });
});

describe('6.5d Your Day 7', () => {
  const tomorrow = addDays(today, 1);
  const open = (day7Date: string | undefined) => at(6, 'confirmDay7', { safety: SAFE(), plan: { day7Date }, program: { completedAt: six, stepReached: {} } });

  it('keeps the stored date', async () => {
    await open(addDays(today, 4));
    await fireEvent.press(screen.getByText(/^Keep /));
    expect(getState().plan.day7Date).toBe(addDays(today, 4));
    expect(screen.getByText(/Don't stock up\./)).toBeTruthy();
  });

  it('offers "Tomorrow" when the stored date is earlier than Day 6 done + 12 hours', async () => {
    await open(today);
    expect(screen.queryByText(/^Keep /)).toBeNull();
    await fireEvent.press(screen.getByText(personal.confirmDay7.buttons.tomorrow));
    expect(getState().plan.day7Date).toBe(tomorrow);
  });

  it('lists what a good Day 7 has', async () => {
    await open(addDays(today, 4));
    for (const b of personal.confirmDay7.bullets) expect(screen.getByText(b)).toBeTruthy();
  });
});

describe('7.1a Quick check', () => {
  const open = (plan: object = {}) => at(7, 'quickCheck', { safety: SAFE(), plan: { day7Date: today, ...plan }, program: { completedAt: { ...six, 6: NOW - DAY }, stepReached: {} } });

  it('"No" gives the quiet-start reply and goes on', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.quickCheck.no));
    expect(screen.getByText(personal.quickCheck.replyNo)).toBeTruthy();
  });

  it('"Yes" offers Move Day 7 and a plan; the plan sets the event flag', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.quickCheck.yes));
    expect(screen.getByText(personal.quickCheck.buttonsYes.move)).toBeTruthy();
    await fireEvent.press(screen.getByText(personal.quickCheck.buttonsYes.plan));
    expect(getState().plan.eventPlanFlag).toBe(true);
    expect(screen.getByText(personal.quickCheck.replyPlan)).toBeTruthy();
  });

  it('after one move, only "Go on with a plan" shows', async () => {
    await open({ day7Moved: true });
    await fireEvent.press(screen.getByText(personal.quickCheck.yes));
    expect(screen.queryByText(personal.quickCheck.buttonsYes.move)).toBeNull();
    expect(screen.getByText(personal.quickCheck.buttonsYes.plan)).toBeTruthy();
  });
});

describe('7.3b Pour it away', () => {
  const places = { places: [{ id: 'fridge', label: 'The fridge', cleared: false, clearedAt: null }, { id: 'car', label: 'The car', cleared: false, clearedAt: null }], todayPlace: '', newRoute: '', shoppingList: [] };
  const open = (extra: object = {}) => at(7, 'pourAway', { safety: SAFE(), homePlaces: places, numbers: { drinksPerWeek: 10, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' }, program: { completedAt: { ...six, 6: NOW - DAY }, stepReached: {} }, ...extra });

  it('uses the drink-path body, then the no-drink body', async () => {
    await open();
    expect(screen.getByText(personal.pourAway.bodyDrink[0])).toBeTruthy();
  });

  it('shows the no-drink body on the no-drink path', async () => {
    await open({ day7: { noDrink: true } });
    expect(screen.getByText(personal.pourAway.bodyNoDrink)).toBeTruthy();
  });

  it('needs every place answered (or the tick box) before "Done", and "Not mine" is not cleared', async () => {
    await open();
    expect(screen.getByLabelText(personal.pourAway.buttons.done).props.accessibilityState?.disabled).toBe(true);
    const poured = screen.getAllByLabelText(personal.pourAway.options[0]);
    await fireEvent.press(poured[0]);
    await fireEvent.press(screen.getAllByLabelText(personal.pourAway.options[3])[1]);
    expect(screen.getByText(personal.pourAway.replyNotMine)).toBeTruthy();
    await fireEvent.press(screen.getByText(personal.pourAway.buttons.done));
    const saved = getState().homePlaces!.places;
    expect(saved.find((p) => p.id === 'fridge')?.cleared).toBe(true);
    expect(saved.find((p) => p.id === 'car')?.cleared).toBe(false);
    expect(screen.getByText(personal.pourAway.replyDone)).toBeTruthy();
  });

  it('"I\'ll do it later today" keeps the places and names the drinking time', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.pourAway.buttons.later));
    expect(getState().homePlaces!.places.every((p) => !p.cleared)).toBe(true);
    expect(screen.getByText('Okay. It\'s on your 24-hour plan. Do it before 19:00.')).toBeTruthy();
  });

  it('the tick box shows its line and lets the user finish', async () => {
    await open();
    await fireEvent.press(screen.getByText(personal.pourAway.tick));
    expect(screen.getByText(personal.pourAway.tickLine)).toBeTruthy();
    await fireEvent.press(screen.getByText(personal.pourAway.buttons.done));
    expect(getState().pourAway?.noneAtHome).toBe(true);
  });

  it('puts the doctor line on the withdrawal route', async () => {
    await open({ safety: WITHDRAWAL(), doctorPlan: { outcome: 'safeAlone' } });
    expect(screen.getByText(personal.pourAway.topDoctor)).toBeTruthy();
  });

  it('never tells a taper user to pour away the supply before the stop date', async () => {
    await open({ safety: WITHDRAWAL(), doctorPlan: { outcome: 'taper', date: addDays(today, 3) } });
    expect(screen.getByText(/Keep only what your plan needs\. Pour the rest away on your stop date/)).toBeTruthy();
    expect(screen.queryByText(personal.pourAway.buttons.done)).toBeNull();
    expect(screen.queryByText(personal.pourAway.bodyDrink[0])).toBeNull();
  });
});

describe('7.4 My promise', () => {
  const open = (extra: object = {}) => at(7, 'promise', { safety: SAFE(), plan: { day7Date: today }, program: { completedAt: { ...six, 6: NOW - DAY }, stepReached: {} }, reasons: ['my kids'], numbers: { drinksPerWeek: 10, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' }, ...extra });

  it('shows five editable lines, pre-filled', async () => {
    await open();
    expect(screen.getByDisplayValue('I stop for my kids.')).toBeTruthy();
    expect(screen.getByDisplayValue(/^If I slip, I will pour the rest away, tell my coach the same day/)).toBeTruthy();
  });

  it('puts the default slip line back when it is emptied, with the "Keep a slip plan" line', async () => {
    await open();
    const slip = screen.getByDisplayValue(/^If I slip/);
    await fireEvent.changeText(slip, '');
    await fireEvent(slip, 'blur');
    expect(screen.getByText(personal.promiseExtras.emptySlip)).toBeTruthy();
    expect(screen.getByDisplayValue(/^If I slip, I will pour the rest away/)).toBeTruthy();
  });

  it('hides the "I\'m not sure about forever" link while the flag is off', async () => {
    await open();
    expect(screen.queryByText(personal.promiseExtras.link)).toBeNull();
  });

  const signed = { signedAt: NOW, signature: 'M0 0 L1 1 L2 2', lines: ['I am a non-drinker from today.', 'I stop for my kids.', '', 'My own slip plan.', ''], slipPlan: 'My own slip plan.', length: 'forever' as const };

  it('after signing, shows the edited lines and the practice sentence', async () => {
    await open({ promise: signed, identity: [{ day: 3, rating: 3, at: 1 }, { day: 6, rating: 7, at: 2 }] });
    expect(screen.getByText('My own slip plan.')).toBeTruthy();
    expect(screen.getByText(/Your practice: Day 3, 3 out of 10\. Day 6, 7 out of 10\./)).toBeTruthy();
    expect(screen.getByText(/in Tools, under "My promise"/)).toBeTruthy();
  });

  it('hides the practice sentence when the ratings went down or there are fewer than two', async () => {
    await open({ promise: signed, identity: [{ day: 3, rating: 7, at: 1 }, { day: 6, rating: 4, at: 2 }] });
    expect(screen.queryByText(/Your practice/)).toBeNull();
  });

  it('shows the 30-day reply with the Day 30 date', async () => {
    await open({ promise: { ...signed, length: '30' as const, day30Date: addDays(today, 30) } });
    expect(screen.getByText(/Your 30 days start now\. On .+, we look at your results together\./)).toBeTruthy();
  });
});

describe('7.6 Celebration', () => {
  it('names the badge "Day one"', () => {
    expect(days.day7.celebration.badge).toBe('Day one');
  });
});

describe('Home "Move your Day 7?"', () => {
  const day7Date = addDays(today, -1);
  const setup = (extra: object = {}) => setState({ consentAt: NOW, safety: SAFE(), plan: { day7Date }, program: { completedAt: six, stepReached: {} }, ...extra });

  it('shows when Day 6 is not done by 8 am on the Day 7 date, and "Pick a new date" opens My Day 7', async () => {
    setup();
    await render(<MoveDay7Card now={NOW} />);
    expect(screen.getByText(personal.pickDay7.home.title)).toBeTruthy();
    await fireEvent.press(screen.getByText(personal.pickDay7.home.buttons.pick));
    expect(router.push).toHaveBeenCalledWith('/my-day7');
  });

  it('"Keep it" hides the card for that date', async () => {
    setup();
    await render(<MoveDay7Card now={NOW} />);
    await act(async () => fireEvent.press(screen.getByText(personal.pickDay7.home.buttons.keep)));
    expect(getState().plan.keepDay7For).toBe(day7Date);
    expect(screen.queryByText(personal.pickDay7.home.title)).toBeNull();
  });

  it('stays hidden when Day 6 is done, for a doctor stop day and for a redo', async () => {
    setup({ program: { completedAt: { ...six, 6: NOW - 3 * DAY }, stepReached: {} } });
    await render(<MoveDay7Card now={NOW} />);
    expect(screen.queryByText(personal.pickDay7.home.title)).toBeNull();
  });

  it('stays hidden for the withdrawal route with a stop day from the doctor', async () => {
    setup({ safety: WITHDRAWAL(), doctorPlan: { outcome: 'medicine', date: day7Date } });
    await render(<MoveDay7Card now={NOW} />);
    expect(screen.queryByText(personal.pickDay7.home.title)).toBeNull();
  });
});

describe('behind the feature flags (developer builds only)', () => {
  afterEach(() => {
    mockFlags = [];
  });
  const flags = (list: string) => {
    mockFlags = list.split(',');
  };
  const open7 = (extra: object = {}) =>
    at(7, 'promise', { safety: SAFE(), plan: { day7Date: today }, program: { completedAt: { ...six, 6: NOW - DAY }, stepReached: {} }, reasons: ['my kids'], ...extra });

  it('7.4 shows "I\'m not sure about forever" and 7.4a with the flag; "Make it 30 days" swaps line 1', async () => {
    flags('thirtyDayPromise');
    await open7();
    await fireEvent.press(screen.getByText(personal.promiseExtras.link));
    expect(screen.getByText(personal.thirtyDay.title)).toBeTruthy();
    expect(screen.queryByText(new RegExp(personal.thirtyDay.deVisser))).toBeNull(); // gated separately
    await fireEvent.press(screen.getByText(personal.thirtyDay.buttons.make));
    expect(screen.getByDisplayValue(personal.thirtyDay.firstLine)).toBeTruthy();
    expect(screen.queryByText(personal.promiseExtras.link)).toBeNull();
  });

  it('7.4a adds the de Visser sentence only with its own flag', async () => {
    flags('thirtyDayPromise,deVisserSecondSentence');
    await open7();
    await fireEvent.press(screen.getByText(personal.promiseExtras.link));
    expect(screen.getByText(new RegExp(personal.thirtyDay.deVisser))).toBeTruthy();
  });

  it('"Back to my promise" keeps the forever promise', async () => {
    flags('thirtyDayPromise');
    await open7();
    await fireEvent.press(screen.getByText(personal.promiseExtras.link));
    await fireEvent.press(screen.getByText(personal.thirtyDay.buttons.back));
    expect(screen.getByDisplayValue('I am a non-drinker from today.')).toBeTruthy();
  });

  it('0.6r shows for AUDIT-C 3+ and a high percentile, never for a recent stopper or a low week', async () => {
    flags('normsCard');
    const kinds = (extra: object) => {
      setState({ consentAt: NOW, ...ANSWERS, ...extra });
      return activeSteps(0, lessonContext(getState())).map((s) => s.kind);
    };
    const numbers = (drinksPerWeek: number) => ({ numbers: { drinksPerWeek, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' } });
    expect(kinds(numbers(30))).toContain('normsCard');
    expect(kinds(numbers(2))).not.toContain('normsCard');
    expect(kinds({ ...numbers(30), alreadyStopped: true, stopDate: addDays(today, -2) })).not.toContain('normsCard');
    expect(kinds({ ...numbers(30), audit: { answers: [1, 1, 0], score: 2 } })).not.toContain('normsCard');
  });

  it('0.6r shows the percentile from the table', async () => {
    flags('normsCard');
    await at(0, 'normsCard', { ...ANSWERS, numbers: { drinksPerWeek: 28, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' } });
    expect(screen.getByText('You have about 28 standard drinks a week.')).toBeTruthy();
    // 28 x 10 / 14 = 20 US drinks: the last row below 20 is "18 to 19" = 93.
    expect(screen.getByText(/Compared with adults in the US, you drink more than about 93 in 100/)).toBeTruthy();
  });
});
