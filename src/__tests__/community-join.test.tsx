import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import CommunityTab from '@/app/(tabs)/community';
import JoinGroup from '@/app/groups/join';
import { pending } from '@/content/app-strings';
import { communityRequests } from '@/services/community-requests';
import { getState, resetState, setState } from '@/store';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn(), canGoBack: jest.fn(() => true), back: jest.fn() },
  Redirect: ({ href }: { href: string }) => jest.requireActual('react').createElement(jest.requireActual('react-native').Text, null, `redirect:${href}`),
}));

const L = pending.community;
const DAY = 86_400_000;

const day7Done = () => setState({ consentAt: Date.now() - 9 * DAY, program: { completedAt: { 0: 1, 7: Date.now() }, stepReached: {} } });

beforeEach(() => {
  resetState();
  setState({ consentAt: Date.now() - 2 * DAY });
  jest.clearAllMocks();
});

async function fillForm(ticks = true) {
  await fireEvent.changeText(screen.getByLabelText(L.nameLabel), 'Sam');
  await fireEvent.changeText(screen.getByLabelText(L.phoneLabel), '50 123 4567');
  if (ticks) {
    await fireEvent.press(screen.getByRole('checkbox', { name: L.consentShare }));
    await fireEvent.press(screen.getByRole('checkbox', { name: L.consentSee }));
  }
}

describe('before Day 7 is complete', () => {
  it('redirects the join screen to Community and shows no form', async () => {
    await render(<JoinGroup />);
    expect(screen.getByText('redirect:/community')).toBeTruthy();
    expect(screen.queryByLabelText(L.phoneLabel)).toBeNull();
  });
  it('shows a note on Community and no join row', async () => {
    await render(<CommunityTab />);
    await fireEvent.press(screen.getByRole('tab', { name: /group/i }));
    expect(screen.getByText(L.locked)).toBeTruthy();
    expect(screen.queryByText(L.title)).toBeNull();
  });
  it('does not open for Day 6', async () => {
    setState({ program: { completedAt: { 6: 1 }, stepReached: {} } });
    await render(<JoinGroup />);
    expect(screen.getByText('redirect:/community')).toBeTruthy();
  });
});

describe('after Day 7', () => {
  beforeEach(day7Done);

  it('keeps Save off until name, number and both ticks are there', async () => {
    await render(<JoinGroup />);
    const save = () => screen.getByRole('button', { name: L.save });
    expect(save().props.accessibilityState?.disabled ?? save().props['aria-disabled']).toBeTruthy();
    await fillForm(false);
    await fireEvent.press(screen.getByRole('checkbox', { name: L.consentShare }));
    await fireEvent.press(save());
    expect(communityRequests.list()).toHaveLength(0);
    await fireEvent.press(screen.getByRole('checkbox', { name: L.consentSee }));
    await fireEvent.press(save());
    expect(communityRequests.list()).toHaveLength(1);
  });

  it('shows the privacy line, the group choices and the rules link', async () => {
    await render(<JoinGroup />);
    expect(screen.getByText(L.privacy)).toBeTruthy();
    for (const g of L.groups) expect(screen.getByRole('radio', { name: g })).toBeTruthy();
    await fireEvent.press(screen.getByText(L.rulesLink));
    expect(router.push).toHaveBeenCalledWith('/groups/rules');
  });

  it('rejects a bad number', async () => {
    await render(<JoinGroup />);
    await fillForm();
    await fireEvent.changeText(screen.getByLabelText(L.phoneLabel), '1234567890123456');
    await fireEvent.press(screen.getByRole('button', { name: L.save }));
    expect(communityRequests.list()).toHaveLength(0);
    expect(screen.getByText(L.phoneNote)).toBeTruthy();
  });

  it('saves a request record, shows the saved state and lists it as unsynced', async () => {
    await render(<JoinGroup />);
    await fillForm();
    await fireEvent.press(screen.getByRole('radio', { name: L.groups[1] }));
    await fireEvent.press(screen.getByRole('button', { name: L.save }));
    expect(screen.getByText(L.saved)).toBeTruthy();
    const [r] = communityRequests.unsynced();
    expect(r).toMatchObject({ name: 'Sam', group: 'women', status: 'requested', syncedAt: null });
    expect(r.phone).toMatch(/^\+\d{8,15}$/);
    expect(r.startWeek).toBeGreaterThanOrEqual(1);
    expect(Object.keys(r).sort()).toEqual(['country', 'group', 'id', 'name', 'phone', 'requestedAt', 'startWeek', 'status', 'syncedAt']);
    await fireEvent.press(screen.getByText(L.again));
    expect(screen.getByLabelText(L.nameLabel)).toBeTruthy();
  });

  it('shows the saved state on Community', async () => {
    setState({ communityRequests: [{ id: 'a', name: 'S', phone: '+971501234567', country: 'AE', group: 'mixed', startWeek: 2, requestedAt: 5, status: 'requested', syncedAt: null }] });
    await render(<CommunityTab />);
    await fireEvent.press(screen.getByRole('tab', { name: /group/i }));
    expect(screen.getByText(L.saved)).toBeTruthy();
    expect(getState().communityRequests).toHaveLength(1);
  });
});
