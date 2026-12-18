import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import LessonList from '@/app/day/[day]';
import { app } from '@/content';
import { resetState, setState } from '@/store';

let mockDay = '0';
jest.mock('expo-router', () => ({
  router: { replace: jest.fn() },
  Redirect: () => null,
  useLocalSearchParams: () => ({ day: mockDay }),
}));

beforeEach(() => resetState());

it('shows the next lesson and resumes from the saved step', async () => {
  mockDay = '0';
  setState({ program: { completedAt: {}, stepReached: { 0: 3 } } });
  await render(<LessonList />);
  expect(screen.getByText('3 of 14 done')).toBeTruthy();
  expect(screen.getByText('0.3 · Up next')).toBeTruthy();
  await fireEvent.press(screen.getByText(app.homeProgram.keepGoing));
  expect(router.replace).toHaveBeenCalledWith('/lesson/0');
});

it('has no start action for a blocked day', async () => {
  mockDay = '6';
  await render(<LessonList />);
  expect(screen.queryByText('Start Day 6')).toBeNull();
  expect(screen.getByText('6.1 · Locked')).toBeTruthy();
});

it.each(['8', '0e2', '', 'NaN'])('redirects an invalid day path (%s)', async (raw) => {
  mockDay = raw;
  await render(<LessonList />);
  expect(screen.toJSON()).toBeNull();
});
