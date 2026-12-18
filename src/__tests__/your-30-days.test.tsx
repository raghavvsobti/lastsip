/** "Your 30 days" (30-day promisers, owner decision, behind feature.thirtyDayPromise). */
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import { personal } from '@/content';
import { YourThirtyDays } from '@/screens/your-30-days';
import { getState, resetState, setState } from '@/store';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
  Redirect: () => null,
}));

const lines = ['For the next 30 days, I live as a non-drinker.', 'I stop for my kids.', 'When the pull comes at 19:00, I will walk.', 'My slip plan.', 'I choose my health, my people and my future.'];
const Y = personal.yourThirtyDays;

beforeEach(() => {
  resetState();
  jest.clearAllMocks();
  setState({
    consentAt: Date.now(),
    reasons: ['my kids', 'my health'],
    freeSince: Date.now() - 30 * 86_400_000,
    promise: { signedAt: Date.now() - 30 * 86_400_000, signature: 'x', lines, slipPlan: lines[3], length: '30', day30Date: '2026-12-20', repeats30: 0 },
  });
});

it('shows the reasons, free days and three choices', async () => {
  await render(<YourThirtyDays onClose={jest.fn()} onNormal={jest.fn()} />);
  expect(screen.getByText(Y.title)).toBeTruthy();
  expect(screen.getByText('Free days: 30 out of 30.')).toBeTruthy();
  expect(screen.getByText('my kids')).toBeTruthy();
  for (const b of Object.values(Y.buttons)) expect(screen.getByText(b)).toBeTruthy();
});

it('"Make it my promise for good" sets the promise to forever and swaps line 1', async () => {
  const onNormal = jest.fn();
  await render(<YourThirtyDays onClose={jest.fn()} onNormal={onNormal} />);
  await fireEvent.press(screen.getByText(Y.buttons.forever));
  expect(getState().promise).toMatchObject({ length: 'forever', lines: [Y.foreverLine, ...lines.slice(1)] });
  expect(screen.getByText(/Your promise now reads "I am a non-drinker\."/)).toBeTruthy();
  await fireEvent.press(screen.getByText(personal.pickDay7.next));
  expect(onNormal).toHaveBeenCalled();
});

it('"Another 30 days" resets the date and counts the repeat', async () => {
  await render(<YourThirtyDays onClose={jest.fn()} onNormal={jest.fn()} />);
  await fireEvent.press(screen.getByText(Y.buttons.again));
  expect(getState().promise?.repeats30).toBe(1);
  expect(getState().promise?.day30Date).not.toBe('2026-12-20');
  expect(screen.getByText(/30 more days, starting now/)).toBeTruthy();
});

it('hides "Another 30 days" after two repeats', async () => {
  setState((s) => ({ promise: { ...s.promise!, repeats30: 2 } }));
  await render(<YourThirtyDays onClose={jest.fn()} onNormal={jest.fn()} />);
  expect(screen.queryByText(Y.buttons.again)).toBeNull();
  expect(screen.getByText(Y.buttons.forever)).toBeTruthy();
});

it('"Talk to my coach first" gives the coach the 30-day summary and opens the chat', async () => {
  await render(<YourThirtyDays onClose={jest.fn()} onNormal={jest.fn()} />);
  await fireEvent.press(screen.getByText(Y.buttons.coach));
  expect(screen.getByText(Y.replyCoach)).toBeTruthy();
  expect(getState().coach.messages.at(-1)).toMatchObject({ from: 'system' });
  expect(getState().coach.messages.at(-1)!.text).toContain('Free days: 30 out of 30.');
  await fireEvent.press(screen.getByText(personal.pickDay7.next));
  expect(router.replace).toHaveBeenCalledWith('/coach');
});
