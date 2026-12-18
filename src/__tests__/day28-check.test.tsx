import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import Day28Check from '@/app/day28-check';
import { later } from '@/content';
import { DAY } from '@/logic/time';
import { getState, resetState, setState } from '@/store';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
  useLocalSearchParams: () => ({}),
}));

const T = Date.now();
const D = later.day28;

beforeEach(() => {
  resetState();
  (router.push as jest.Mock).mockClear();
  (router.replace as jest.Mock).mockClear();
  setState({ consentAt: T - 30 * DAY, freeSince: T - 28 * DAY, audit: { answers: [3, 1, 0], score: 4 }, mood: { answers: [0, 0, 0, 0], phq2: 0, gad2: 0, score: 0, suicideAnswer: 'not_asked', recheckFreeDay: 28, at: T - 28 * DAY }, health: { bp1: '150/95', ggt1: 80 } });
});

const answerAll = async (mood: number[], q5: number) => {
  await render(<Day28Check />);
  await fireEvent.press(screen.getByText(D.intro.button));
  for (const m of mood) {
    await fireEvent.press(screen.getByText(D.mood.options[m]));
    await fireEvent.press(screen.getByText(D.results.next));
  }
  await fireEvent.press(screen.getByText(D.drinking.q5.options[q5]));
};

describe('Day 28 check', () => {
  it('saves the answers beside Day 0 and shows the zero reply', async () => {
    await answerAll([0, 0, 0, 0], 0);
    await fireEvent.press(screen.getByText(D.drinking.button));
    expect(getState().recheck).toHaveLength(1);
    expect(getState().recheck[0]).toMatchObject({ source: 'day28', auditC: 0, phq2: 0 });
    expect(getState().checkDone?.d28).toBeDefined();
    expect(getState().audit?.score).toBe(4);
    expect(screen.getByText(D.results.title)).toBeTruthy();
  });

  it('asks the suicide question after Question 2 when the first two add up to 3', async () => {
    await render(<Day28Check />);
    await fireEvent.press(screen.getByText(D.intro.button));
    await fireEvent.press(screen.getByText(D.mood.options[2]));
    await fireEvent.press(screen.getByText(D.results.next));
    await fireEvent.press(screen.getByText(D.mood.options[1]));
    await fireEvent.press(screen.getByText(D.results.next));
    expect(screen.getByText(D.mood.more.question)).toBeTruthy();
    await fireEvent.press(screen.getByText(D.mood.more.options[0]));
    expect(router.push).toHaveBeenCalledWith('/crisis?from=check');
  });

  it('opens the Slip flow when drinking is 2 to 3 times a week or more, then asks for body numbers', async () => {
    await answerAll([0, 0, 0, 0], 3);
    await fireEvent.press(screen.getByText(D.results.next));
    await fireEvent.press(screen.getByText(D.drinking.q6.options[0]));
    await fireEvent.press(screen.getByText(D.results.next));
    await fireEvent.press(screen.getByText(D.drinking.q7.options[0]));
    await fireEvent.press(screen.getByText(D.drinking.button));
    await fireEvent.press(screen.getByText(D.results.next));
    expect(router.push).toHaveBeenCalledWith('/slip');
    expect(screen.getByText(D.body.title)).toBeTruthy();
  });
});
