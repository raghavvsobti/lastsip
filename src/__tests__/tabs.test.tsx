import { fireEvent, render, screen } from '@testing-library/react-native';

import { router } from 'expo-router';

import CommunityTab from '@/app/(tabs)/community';
import ProgressTab from '@/app/(tabs)/progress';
import ToolsTab from '@/app/(tabs)/tools';
import { ShareCard } from '@/components/share-card';
import { after, app, days } from '@/content';
import { DAY } from '@/logic/time';
import { resetState, setState } from '@/store';

jest.mock('expo-router', () => ({ router: { push: jest.fn() }, Redirect: () => null }));

const DAY7_DONE = { program: { completedAt: { 7: Date.now() }, stepReached: {} } };

beforeEach(() => {
  resetState();
  jest.clearAllMocks();
});

it('keeps both craving tools and urgent support directly accessible', async () => {
  const { sos, breathing, unwell } = after.tools.rows;
  setState(DAY7_DONE);
  await render(<ToolsTab />);
  for (const [row, route] of [[sos, '/sos'], [breathing, '/breathing'], [unwell, '/unwell']] as const) {
    await fireEvent.press(screen.getByRole('button', { name: `${row.label}. ${row.line}. ${row.action}` }));
    expect(router.push).toHaveBeenLastCalledWith(route);
  }
});

it('shows the amount saved in the upcoming nine-month milestone', async () => {
  setState({
    ...DAY7_DONE,
    freeSince: Date.now() - 200 * DAY,
    numbers: { drinksPerWeek: 7, costPerDrink: 2, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
  });
  await render(<ProgressTab />);
  expect(screen.getByText(/270 clear mornings.*400/)).toBeTruthy();
  expect(screen.queryByText(/\[money saved\]/)).toBeNull();
});

it('selects the buddy tab and exposes the waiting state', async () => {
  const c = app.community;
  await render(<CommunityTab />);
  await fireEvent.press(screen.getByRole('tab', { name: c.sections.buddy }));
  expect(screen.getByRole('tab', { selected: true, name: c.sections.buddy })).toBeTruthy();
  await fireEvent.press(screen.getByText(c.buddy.button));
  expect(screen.getByText(c.buddy.searching)).toBeTruthy();
});

it('omits the app name from each new card until opted in', async () => {
  const view = await render(<ShareCard text={after.milestoneExtras.day7ShareText} />);
  expect(screen.queryByText('LastSip')).toBeNull();
  await fireEvent.press(screen.getByText(days.SHARE_NAME_TICK));
  expect(screen.getByText('LastSip')).toBeTruthy();
  await view.unmount();
  await render(<ShareCard text={after.milestoneExtras.day7ShareText} />);
  expect(screen.queryByText('LastSip')).toBeNull();
});
