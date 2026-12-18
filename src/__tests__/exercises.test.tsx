/**
 * The daily and ongoing exercises render in all six themes with approved copy, and
 * the main paths (task check-in, pregnancy variants, doctor card, Day 8 check-in) work.
 */
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import CheckIn from '@/app/check-in';
import DoctorCardScreen from '@/app/doctor-card';
import { exercises } from '@/content';
import { DAY_GAP_MS, type ProgramDay } from '@/logic/program';
import { DAY } from '@/logic/time';
import { TaskCard } from '@/screens/exercises/common';
import { WaitTimer } from '@/screens/exercises/day0-1';
import { Home } from '@/screens/home';
import { LessonRunner } from '@/screens/lesson';
import { activeSteps } from '@/screens/lesson/steps';
import { ONGOING_SCREENS } from '@/screens/ongoing';
import { getState, resetState, setState } from '@/store';
import { themes, type ThemeId } from '@/theme';

jest.mock('expo-router', () => {
  const React = jest.requireActual('react');
  return {
    router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
    Redirect: () => null,
    useLocalSearchParams: () => ({}),
    useFocusEffect: (cb: () => void) => React.useEffect(() => cb(), [cb]),
  };
});

const T = Date.now();
const X = exercises;
const doneThrough = (last: number) =>
  Object.fromEntries(Array.from({ length: last + 1 }, (_, d) => [d, T - 20 * DAY + d * DAY_GAP_MS]));
const NO = Array.from({ length: 9 }, () => false);
const PREGNANT = NO.map((_, i) => i === 6);

function atStep(day: ProgramDay, kind: string, extra: Partial<ReturnType<typeof getState>> = {}) {
  const index = activeSteps(day, {}).findIndex((s) => s.kind === kind);
  setState({
    consentAt: T,
    audit: { answers: [2, 2, 1], score: 5 },
    safety: NO,
    route: 'safe',
    numbers: { drinksPerWeek: 14, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
    triggers: ['After work', 'With friends'],
    ...extra,
    program: { completedAt: doneThrough(day - 1), stepReached: { [day]: index } },
  });
}

beforeEach(() => {
  resetState();
  jest.clearAllMocks();
});

const EXERCISE_STEPS: [ProgramDay, string, string][] = [
  [0, 'importance', X.readiness.importance.title],
  [0, 'diarySetup', X.readiness.diarySetup.title],
  [1, 'readyCheck', X.readiness.confidence.title],
  [1, 'triggerMap', X.triggerMap.strength.title],
  [2, 'beliefTest', X.beliefTest.pick.title],
  [3, 'bodyPeople', X.bodyCheck.title],
  [4, 'alcoholFreeHome', X.home.places.title],
  [5, 'ifThen', X.plans.events.title],
  [6, 'firstEvening', X.evening.planner.title],
  [7, 'plan24', X.plan24.title],
  [7, 'doctorCard', X.doctorCard.card1.title],
];

describe.each(Object.keys(themes) as ThemeId[])('exercises in %s', (themeId) => {
  it.each(EXERCISE_STEPS)('Day %i %s shows its first screen', async (day, kind, title) => {
    atStep(day, kind, { themeId });
    await render(<LessonRunner day={day} />);
    expect(screen.getByText(title)).toBeTruthy();
  });

  it.each(Object.keys(ONGOING_SCREENS))('ongoing %s renders', async (id) => {
    setState({ consentAt: T, themeId, program: { completedAt: doneThrough(7), stepReached: {} }, freeSince: T - 30 * DAY });
    const Body = ONGOING_SCREENS[id];
    await render(<Body onDone={jest.fn()} />);
    expect(screen.toJSON()).toBeTruthy();
  });
});

describe("Yesterday's task", () => {
  it('records "Not yet" with "Do it today" and moves on', async () => {
    atStep(2, 'taskCheck');
    await render(<LessonRunner day={2} />);
    expect(screen.getByText(X.tasks.wait_10.title)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.taskCheck.options.notYet));
    expect(screen.getByText(X.tasks.wait_10.replies.notYet)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.taskCheck.doToday));
    expect(getState().tasks[1]).toMatchObject({ id: 'wait_10', status: 'not_yet', carriedToToday: true });
    await fireEvent.press(screen.getByText(X.taskCheck.button));
    expect(getState().program.stepReached[2]).toBe(2);
  });

  it('uses the pregnancy reply for "Count tonight"', async () => {
    atStep(1, 'taskCheck', { safety: PREGNANT });
    await render(<LessonRunner day={1} />);
    await fireEvent.press(screen.getByText(X.taskCheck.options.notYet));
    expect(screen.getByText(X.tasks.count_tonight.replies.notYetPregnant)).toBeTruthy();
  });

  it('asks about the 24-hour plan before Question 1 of the first check-in on Day 8', async () => {
    setState({ consentAt: T, program: { completedAt: doneThrough(7), stepReached: {} }, freeSince: T - DAY });
    await render(<CheckIn />);
    expect(screen.getByText(X.tasks.first_24h.shown)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.taskCheck.options.yes));
    expect(screen.getByText(X.tasks.first_24h.replies.yes)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.taskCheck.button));
    expect(getState().tasks[7]?.status).toBe('yes');
  });
});

describe('task cards', () => {
  it('Day 1: pregnancy text and line replace the usual text', async () => {
    setState({ consentAt: T, audit: { answers: [1, 0, 0], score: 1 }, safety: PREGNANT, route: 'doctor' });
    await render(<TaskCard day={1} />);
    expect(screen.getByText(X.tasks.wait_10.textPregnant)).toBeTruthy();
    expect(screen.getByText(X.pregnancyLines.pregnant_stop_now)).toBeTruthy();
    expect(screen.queryByText(X.tasks.wait_10.text)).toBeNull();
    expect(screen.queryByText(X.tasks.wait_10.extra04b)).toBeNull();
  });

  it('Day 1: the 0.4b line for users sent to a doctor', async () => {
    setState({ consentAt: T, audit: { answers: [4, 4, 4], score: 12 }, safety: NO.map((_, i) => i === 0), route: 'doctor' });
    await render(<TaskCard day={1} />);
    expect(screen.getByText(X.tasks.wait_10.text)).toBeTruthy();
    expect(screen.getByText(X.tasks.wait_10.extra04b)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.tasks.wait_10.button));
    expect(router.push).toHaveBeenCalledWith('/wait-timer');
  });

  it('Day 6: hides "One drink only bought for Day 7" for the pregnancy flags', async () => {
    setState({ consentAt: T, audit: { answers: [1, 0, 0], score: 1 }, safety: PREGNANT, route: 'doctor' });
    await render(<TaskCard day={6} />);
    expect(screen.queryByText(X.tasks.set_up_tomorrow.checklist[3])).toBeNull();
    expect(screen.getByText(X.tasks.set_up_tomorrow.checklist[0])).toBeTruthy();
  });

  it('Day 6: shows it otherwise, and saves ticks', async () => {
    setState({ consentAt: T, audit: { answers: [1, 0, 0], score: 1 }, safety: NO, route: 'safe' });
    await render(<TaskCard day={6} />);
    await fireEvent.press(screen.getByText(X.tasks.set_up_tomorrow.checklist[3]));
    expect(getState().evening?.setUp).toEqual([X.tasks.set_up_tomorrow.checklist[3]]);
  });

  it('Day 2: no next-morning test for the pregnancy flags', async () => {
    setState({ consentAt: T, audit: { answers: [1, 0, 0], score: 1 }, safety: PREGNANT, route: 'doctor' });
    await render(<TaskCard day={2} />);
    expect(screen.queryByText(X.tasks.morning_test.title)).toBeNull();
  });
});

describe('doctor card', () => {
  it('has the Profile top line, the crisis button, and saves the list', async () => {
    setState({ consentAt: T });
    await render(<DoctorCardScreen />);
    expect(screen.getByText(X.doctorCard.topProfile)).toBeTruthy();
    await fireEvent.press(screen.getByText(X.doctorCard.card1.redButton));
    expect(router.push).toHaveBeenCalledWith('/crisis');
    await fireEvent.press(screen.getByText(X.readiness.importance.button));
    await fireEvent.press(screen.getByText(X.doctorCard.card2.save));
    expect(screen.getByText(X.doctorCard.card2.replySaved)).toBeTruthy();
    expect(getState().doctorCard).toEqual({ seenProfile: true, listSaved: true });
  });
});

describe('10-minute wait', () => {
  it('starts after the first rating', async () => {
    await render(<WaitTimer onDone={jest.fn()} />);
    expect(screen.getByText(X.waitTimer.before)).toBeTruthy();
    await fireEvent(screen.getByLabelText(X.waitTimer.before), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await fireEvent.press(screen.getByText(X.evening.testRun.button));
    expect(screen.getByText(X.waitTimer.line)).toBeTruthy();
    expect(screen.getByText('10:00')).toBeTruthy();
  });
});

describe('Home cards', () => {
  it('shows the diary card and the Count tonight task after Day 0', async () => {
    setState({ consentAt: T, program: { completedAt: { 0: T - 60_000 }, stepReached: {} } });
    await render(<Home />);
    expect(screen.getByText(X.readiness.homeCard.line)).toBeTruthy();
    expect(screen.getByText(X.tasks.count_tonight.title)).toBeTruthy();
  });

  it('shows "This week" with urge surfing on Day 8', async () => {
    setState({ consentAt: T, program: { completedAt: { ...doneThrough(6), 7: T - DAY }, stepReached: {} }, freeSince: T - DAY });
    await render(<Home />);
    expect(screen.getByText(`This week: ${X.urgeSurf.name} · ${X.urgeSurf.minutes} min`)).toBeTruthy();
  });
});
