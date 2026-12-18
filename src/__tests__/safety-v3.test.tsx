/** Version 3 safety screens: 0.4a to 0.4d by route, 0.4b-plan, Question 0, Slip 2b and 2c. */
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import CheckIn from '@/app/check-in';
import DoctorPlanScreen from '@/app/doctor';
import Slip from '@/app/slip';
import { after, day0 } from '@/content';
import { DAY_GAP_MS } from '@/logic/program';
import { localDateKey } from '@/logic/time';
import { LessonRunner } from '@/screens/lesson';
import { activeSteps } from '@/screens/lesson/steps';
import { getState, resetState, setState } from '@/store';
import { safetyFor, SAFE, WITHDRAWAL } from '@/store/test-helpers';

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
const DAY = 86_400_000;
const resultIndex = activeSteps(0, {}).findIndex((s) => s.kind === 'result');

function atResult(extra: Parameters<typeof setState>[0]) {
  setState({ consentAt: T, program: { completedAt: {}, stepReached: { 0: resultIndex } }, ...(extra as object) });
}

beforeEach(() => {
  resetState();
  jest.clearAllMocks();
});

describe('0.4 screen by route', () => {
  it('safe: 0.4a', async () => {
    atResult({ audit: { answers: [3, 1, 0], score: 4 }, safety: SAFE() });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.safeToContinue.title)).toBeTruthy();
  });

  it('check: 0.4c with its reason lines', async () => {
    atResult({ audit: { answers: [3, 1, 0], score: 4 }, safety: safetyFor({ s6: ['liver'] }, [3, 1, 0]) });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.tellDoctor.title)).toBeTruthy();
    expect(screen.getByText(day0.tellDoctor.reasons.liver)).toBeTruthy();
  });

  it('withdrawal: 0.4b Body A with the closed line', async () => {
    atResult({ audit: { answers: [1, 0, 0], score: 1 }, safety: WITHDRAWAL() });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.seeDoctor.title)).toBeTruthy();
    expect(screen.getByText(day0.seeDoctor.closedLine)).toBeTruthy();
  });

  it('recent stop on withdrawal: 0.4d with the danger list, never the shakes line (gated)', async () => {
    atResult({ audit: { answers: [4, 3, 2], score: 9 }, safety: safetyFor({}, [4, 3, 2]), alreadyStopped: true, stopDate: localDateKey(T - 2 * DAY) });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.keepSafe.title)).toBeTruthy();
    expect(screen.queryByText(day0.keepSafe.shakesLine)).toBeNull();
    expect(screen.getByText('have a fit (seizure)')).toBeTruthy();
  });
});

describe('0.4b-plan', () => {
  it('option 4 opens Day 7 when reached', async () => {
    setState({ consentAt: T, audit: { answers: [1, 0, 0], score: 1 }, safety: WITHDRAWAL() });
    await render(<DoctorPlanScreen />);
    await fireEvent.press(screen.getByText(day0.doctorPlan.options[3]));
    await fireEvent.press(screen.getByText(day0.auditC.button));
    expect(screen.getByText(day0.doctorPlan.safeAlone)).toBeTruthy();
    expect(getState().doctorPlan.outcome).toBe('safeAlone');
  });

  it('option 6 opens "Hard to get a doctor?"', async () => {
    setState({ consentAt: T, safety: WITHDRAWAL() });
    await render(<DoctorPlanScreen />);
    await fireEvent.press(screen.getByText(day0.doctorPlan.options[5]));
    await fireEvent.press(screen.getByText(day0.auditC.button));
    expect(router.replace).toHaveBeenCalledWith('/doctor-help');
  });
});

describe('check-in Question 0', () => {
  const done7 = () => Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, T - DAY - (7 - d) * DAY_GAP_MS]));
  it('opens the Emergency screen for a danger sign on Day 8', async () => {
    setState({ consentAt: T, program: { completedAt: done7(), stepReached: {} }, freeSince: T - DAY, tasks: { 7: { id: 'first_24h', status: 'yes', answeredAt: T } } });
    await render(<CheckIn />);
    expect(screen.getByText(after.bodyCheck.title)).toBeTruthy();
    await fireEvent.press(screen.getByText(after.bodyCheck.options[6]));
    await fireEvent.press(screen.getByText(after.bodyCheck.next));
    expect(router.replace).toHaveBeenCalledWith('/emergency');
  });
});

describe('Slip 2b and 2c', () => {
  it('moves a heavy, still-drinking slip to withdrawal and shows the doctor reply', async () => {
    setState({ consentAt: T, audit: { answers: [3, 1, 0], score: 4 }, safety: SAFE(), freeSince: T - 10 * DAY });
    await render(<Slip />);
    await fireEvent.press(screen.getByText(after.slip.thanks.button));
    await fireEvent.press(screen.getByText(after.slip.howMuch.options[2]));
    await fireEvent.press(screen.getByText(after.slip.howMuch.heavyButtons.next));
    await fireEvent.press(screen.getByText(after.slip.rightNow.options[1]));
    expect(screen.getByText(after.slip.rightNow.replyDoctor)).toBeTruthy();
    expect(getState().slipEscalated).toBe(true);
    expect(getState().safety?.route).toBe('withdrawal');
    await fireEvent.press(screen.getByText(after.slip.rightNow.doctorButtons.next));
    await fireEvent.press(screen.getByText(after.slip.feeling.options[2]));
    expect(router.replace).toHaveBeenCalledWith('/crisis?from=slip');
  });
});
