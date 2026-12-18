/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Render smoke tests: each main screen renders with approved copy and without
 * throwing, in both a fresh state and an after-Day-7 state.
 */
import { render, screen } from '@testing-library/react-native';

import { after, app, day0, days, exercises, support } from '@/content';
import { DAY_GAP_MS } from '@/logic/program';
import { DAY } from '@/logic/time';
import { LessonRunner } from '@/screens/lesson';
import { Home } from '@/screens/home';
import { resetState, setState } from '@/store';
import { SAFE, WITHDRAWAL } from '@/store/test-helpers';
import { themes, type ThemeId, typography } from '@/theme';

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

function finishedProgram(route: 'safe' | 'doctor' = 'safe') {
  setState({
    consentAt: T - 10 * DAY,
    safety: route === 'doctor' ? WITHDRAWAL() : SAFE(),
    reasons: ['my kids', 'my sleep'],
    numbers: { drinksPerWeek: 21, costPerDrink: 30, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
    program: {
      completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, T - 20 * DAY + d * DAY_GAP_MS])),
      stepReached: {},
    },
    freeSince: T - 12 * DAY,
    milestonesSeen: [1, 3, 7],
  });
}

beforeEach(() => resetState());

describe.each(Object.keys(themes) as ThemeId[])('Home in %s', (themeId) => {
  beforeEach(() => setState({ themeId }));

  it('shows Day 0 and its Start button for a new user', async () => {
    setState({ consentAt: T });
    await render(<Home />);
    expect(screen.getByText(app.brandName)).toHaveStyle({
      color: themes[themeId].primary,
      fontFamily: typography[themeId].fonts.headingBold,
    });
    expect(screen.getByText('Day 0 of 7')).toBeTruthy();
    expect(screen.getByText(app.dayCards[0].title)).toBeTruthy();
    expect(screen.getByText('Start Day 0')).toBeTruthy();
    expect(screen.getByText(app.homeProgram.sos)).toBeTruthy();
  });

  it('shows the 12-hour wait after Day 0 and the two-reason strip', async () => {
    setState({ consentAt: T, reasons: ['my kids', 'my sleep'], program: { completedAt: { 0: T - 60_000 }, stepReached: {} } });
    await render(<Home />);
    expect(screen.getByText('Day 1 of 7')).toBeTruthy();
    expect(screen.getByText(/^Day 1 opens in 11 h 59 min$/)).toBeTruthy();
    expect(screen.getByText('You stop for my kids and my sleep.')).toBeTruthy();
  });

  it('shows days free, the check-in and the next health win after Day 7', async () => {
    finishedProgram();
    await render(<Home />);
    expect(screen.getByText('Day 12 free')).toBeTruthy();
    expect(screen.getByText(app.homeAfter.checkIn)).toBeTruthy();
    expect(screen.getByText('Next health win in 2 days.')).toBeTruthy();
    expect(screen.getByLabelText(support.coach.card.button)).toBeTruthy();
  });
});

describe('Lessons', () => {
  it('restores the questionnaire if a saved safety step has lost its answers', async () => {
    setState({ consentAt: T, program: { completedAt: {}, stepReached: { 0: 2 } } });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.auditC.questions[0].text)).toBeTruthy();
  });

  it('starts Day 0 with the welcome card', async () => {
    setState({ consentAt: T });
    await render(<LessonRunner day={0} />);
    expect(screen.getByText(day0.welcome.title)).toBeTruthy();
    expect(screen.getByText(day0.welcome.button)).toBeTruthy();
  });

  it('shows 7.0a instead of Day 7 for withdrawal users without a plan', async () => {
    setState({
      consentAt: T,
      safety: WITHDRAWAL(),
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.getByText(days.day7.closed.title)).toBeTruthy();
  });

  it('opens Day 7 at "Before you start" after "It\'s safe for me to stop on my own"', async () => {
    setState({
      consentAt: T,
      safety: WITHDRAWAL(),
      doctorPlan: { outcome: 'safeAlone', talkedAt: T },
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: { 7: 2 } },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.getByText(days.day7.beforeStart.title)).toBeTruthy();
    expect(screen.getByText(days.day7.beforeStart.doctorChoice.withoutDrink)).toBeTruthy();
  });

  it('starts Days 1 to 7 with the drink diary question', async () => {
    setState({
      consentAt: T,
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.getByText(exercises.diary.d1.question)).toBeTruthy();
  });

  it('skips the diary on a redo of Day 7 after a slip and hides the drink choice', async () => {
    setState({
      consentAt: T,
      slipRedo: true,
      audit: { answers: [1, 0, 0], score: 1 },
      safety: WITHDRAWAL(),
      doctorPlan: { outcome: 'safeAlone', talkedAt: T },
      program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((d) => [d, T - 10 * DAY + d * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={7} />);
    expect(screen.queryByText(exercises.diary.d1.question)).toBeNull();
    expect(screen.getByText(days.day7.beforeStart.title)).toBeTruthy();
    expect(screen.queryByText(days.day7.beforeStart.doctorChoice.withDrink)).toBeNull();
  });

  it.each([1, 2, 3, 4, 5, 6] as const)('renders the first step of Day %i', async (d) => {
    setState({
      consentAt: T,
      program: { completedAt: Object.fromEntries(Array.from({ length: d }, (_, i) => [i, T - 30 * DAY + i * DAY_GAP_MS])), stepReached: {} },
    });
    await render(<LessonRunner day={d} />);
    expect(screen.toJSON()).toBeTruthy();
  });
});

describe('Tabs and safety screens', () => {
  it('Progress shows money and the healing card', async () => {
    finishedProgram();
    const Progress = require('@/app/(tabs)/progress').default;
    await render(<Progress />);
    expect(screen.getByText(after.progress.title)).toBeTruthy();
    expect(screen.getByText('12')).toBeTruthy();
    expect(screen.getByText(after.progress.healing.title)).toBeTruthy();
  });

  it('Profile shows private notifications on and the badges row', async () => {
    finishedProgram();
    const Profile = require('@/app/(tabs)/profile').default;
    await render(<Profile />);
    expect(screen.getByText(app.profile.rows.privateNotifications.label)).toBeTruthy();
    expect(screen.getByLabelText(app.profile.rows.privateNotifications.label).props.value).toBe(true);
    expect(screen.getByText(/of 22 earned$/)).toBeTruthy();
  });

  it('Emergency screen calls the local number (998 by default)', async () => {
    const Emergency = require('@/app/emergency').default;
    await render(<Emergency />);
    expect(screen.getByText(support.emergency.title)).toBeTruthy();
    expect(screen.getByText(/^Call \d+ now$/)).toBeTruthy();
    expect(screen.getByText(support.emergency.addContact)).toBeTruthy();
  });

  it('Tools, Community and the timeline render', async () => {
    finishedProgram();
    for (const path of ['@/app/(tabs)/tools', '@/app/(tabs)/community', '@/app/timeline', '@/app/badges', '@/app/check-in', '@/app/slip', '@/app/groups/join']) {
      const C = require(path).default;
      await render(<C />);
      expect(screen.toJSON()).toBeTruthy();
    }
  });
});

it('distinguishes the current day from completed days in Pulse', async () => {
  setState({
    themeId: 'pulse', consentAt: T - 4 * DAY,
    program: { completedAt: { 0: T - 3 * DAY, 1: T - DAY }, stepReached: {} },
  });
  await render(<Home />);
  expect(screen.getByText('Day 2 of 7')).toBeTruthy();
  expect(screen.getByText('1 of 7 done')).toBeTruthy();
  expect(screen.getByRole('progressbar', { name: '1 of 7 done' })).toBeTruthy();
});
