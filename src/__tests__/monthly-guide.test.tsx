import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import MonthlyCardScreen from '@/app/monthly/[id]';
import FirstWeekend from '@/app/first-weekend';
import GuideInvite from '@/app/guide-invite';
import { later } from '@/content';
import { getState, resetState, setState } from '@/store';

let mockId = 'm6';
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
  useLocalSearchParams: () => ({ id: mockId }),
}));

beforeEach(() => {
  resetState();
  setState({ consentAt: Date.now(), freeSince: Date.now() - 151 * 86_400_000 });
  (router.push as jest.Mock).mockClear();
});

const card = (cid: string) => later.monthlyCards.find((c) => c.id === cid)!;

describe('monthly cards', () => {
  it.each(['m4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'])('%s renders its title', async (cid) => {
    mockId = cid;
    await render(<MonthlyCardScreen />);
    expect(screen.getByText(card(cid).title)).toBeTruthy();
  });

  it('M6 saves the identity line', async () => {
    mockId = 'm6';
    await render(<MonthlyCardScreen />);
    await fireEvent.press(screen.getByText(card('m6').examples[0]));
    await fireEvent.press(screen.getByText(card('m6').saveButton!));
    expect(getState().identityLine).toBe('goes for a swim on Saturday.');
    expect(screen.getByText(card('m6').reply!)).toBeTruthy();
  });

  it('M8 opens the crisis card on a self-harm word and saves nothing', async () => {
    mockId = 'm8';
    await render(<MonthlyCardScreen />);
    await fireEvent.changeText(screen.getByLabelText(card('m8').fieldLabels[0]), 'I want to die');
    await fireEvent.press(screen.getByText(card('m8').saveButton!));
    expect(router.push).toHaveBeenCalledWith('/crisis?from=check');
    expect(getState().bigDayKit).toBeUndefined();
  });

  it('M8 saves the kit; M12 saves the plan and an anniversary event', async () => {
    mockId = 'm8';
    const { unmount } = await render(<MonthlyCardScreen />);
    await fireEvent.changeText(screen.getByLabelText(card('m8').fieldLabels[0]), 'Sam');
    await fireEvent.press(screen.getByText(card('m8').saveButton!));
    expect(getState().bigDayKit).toMatchObject({ who: 'Sam' });
    await unmount();
    mockId = 'm12';
    await render(<MonthlyCardScreen />);
    await fireEvent.changeText(screen.getByPlaceholderText(card('m12').placeholder!), 'have a long walk');
    await fireEvent.press(screen.getByText(card('m12').saveButton!));
    expect(getState().anniversaryPlan).toBe('have a long walk');
    expect(getState().events.some((e) => e.type === 'anniversary')).toBe(true);
  });

  it('M10 hides the guide button for guides', async () => {
    mockId = 'm10';
    setState({ guide: { status: 'active' } });
    await render(<MonthlyCardScreen />);
    expect(screen.queryByText(card('m10').buttons[1])).toBeNull();
  });
});

describe('first weekend morning and guide invite', () => {
  it('saves the slider', async () => {
    await render(<FirstWeekend />);
    await fireEvent.press(screen.getByText(later.firstWeekendCard.morning.options[0]));
    await fireEvent.press(screen.getByText(later.day28.results.next));
    expect(screen.getByText(later.firstWeekendCard.morning.sliderTitle)).toBeTruthy();
  });

  it('Not now stores the time; Start the training sets the guide status', async () => {
    const { unmount } = await render(<GuideInvite />);
    await fireEvent.press(screen.getByText(later.guideInvite.buttons[1]));
    expect(getState().guideInvite?.notNowAt).toBeDefined();
    await unmount();
    await render(<GuideInvite />);
    await fireEvent.press(screen.getByText(later.guideInvite.buttons[0]));
    expect(getState().guide?.status).toBe('training');
    expect(screen.getByText(later.guideInvite.replyStart)).toBeTruthy();
  });
});
