import { fireEvent, render, screen } from '@testing-library/react-native';

import CoachChat from '@/app/coach';
import BookCall from '@/app/coach/book';
import RateChat from '@/app/coach/rate';
import { env } from '@/config/env';
import { support } from '@/content';
import { coachService, dueCoachMessages } from '@/services/coach';
import { getState } from '@/store';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: () => true } }));
const { router } = jest.requireMock('expo-router') as { router: { push: jest.Mock } };
const original = env.playBuild;

beforeEach(() => { env.playBuild = true; });
afterEach(() => { env.playBuild = original; jest.clearAllMocks(); });

it.each([CoachChat, BookCall, RateChat])('shows unavailable support on every direct coach entry', async (Entry) => {
  await render(<Entry />);
  expect(screen.getByText(support.playCoach.notice)).toBeTruthy();
  expect(screen.queryByText(support.coach.book.button)).toBeNull();
  expect(screen.queryByText(support.coach.chat.replyTime)).toBeNull();
  expect(screen.queryByText(support.coach.rate.button)).toBeNull();
  await fireEvent.press(screen.getByLabelText(support.playCoach.urgent));
  expect(router.push).toHaveBeenCalledWith('/unwell');
});

it('does not mutate stored coach data or produce pretend coach messages in Play', async () => {
  const before = getState().coach;
  await coachService.send('synthetic message');
  await coachService.bookCall(Date.now(), 15);
  await coachService.rate(5);
  expect(getState().coach).toEqual(before);
  expect(dueCoachMessages(Date.now())).toEqual([]);
});
