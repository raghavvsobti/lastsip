/**
 * Progress and Tools tabs show only after Day 7 is complete, and the course (Home cards, day and
 * lesson routes) disappears then. A slip redo of Day 6 and 7 opens the course again.
 */
import { render, screen } from '@testing-library/react-native';
import DayRoute from '@/app/day/[day]';
import LessonRoute from '@/app/lesson/[day]';
import ProfileTab from '@/app/(tabs)/profile';
import ProgressTab from '@/app/(tabs)/progress';
import ToolsTab from '@/app/(tabs)/tools';
import { AppTabs } from '@/components/app-tabs';
import { after, app } from '@/content';
import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { DAY } from '@/logic/time';
import { Home } from '@/screens/home';
import { resetState, setState } from '@/store';
import { actions } from '@/store/actions';

let mockDay = '1';
const mockRedirects: string[] = [];

jest.mock('expo-router', () => {
  const React = jest.requireActual('react');
  return {
    router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
    Redirect: ({ href }: { href: string }) => {
      mockRedirects.push(href);
      return null;
    },
    useLocalSearchParams: () => ({ day: mockDay }),
    useFocusEffect: (cb: () => void) => React.useEffect(() => cb(), [cb]),
  };
});

jest.mock('expo-router/native-tabs', () => {
  const { View: V, Text: X } = jest.requireActual('react-native');
  const Trigger = ({ name, hidden, children }: { name: string; hidden?: boolean; children?: unknown }) => (
    <V testID={`tab-${name}`} accessibilityState={{ disabled: Boolean(hidden) }}>{children as never}</V>
  );
  const Label = ({ children }: { children?: unknown }) => <X>{children as never}</X>;
  const Icon = () => null;
  Trigger.Label = Label;
  Trigger.Icon = Icon;
  return { NativeTabs: Object.assign(({ children }: { children?: unknown }) => <V>{children as never}</V>, { Trigger }) };
});

jest.mock('@/screens/lesson', () => ({
  LessonRunner: ({ day }: { day: number }) => {
    const { Text: T } = jest.requireActual('react-native');
    return <T>{`lesson-runner-${day}`}</T>;
  },
}));

const T0 = Date.now();
const BASE = {
  consentAt: T0 - 30 * DAY,
  reasons: ['my kids'],
  numbers: { drinksPerWeek: 14, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
};
const before = () => setState({ ...BASE, program: { completedAt: { 0: T0 - 3 * DAY }, stepReached: {} } });
const afterDay7 = () =>
  setState({
    ...BASE,
    freeSince: T0 - 5 * DAY,
    program: { completedAt: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((d) => [d, T0 - 20 * DAY + d * DAY])), stepReached: {} },
  });

const tabDisabled = (name: string) => screen.getByTestId(`tab-${name}`).props.accessibilityState.disabled as boolean;

beforeEach(() => {
  resetState();
  mockRedirects.length = 0;
  mockDay = '1';
});

describe('bottom tabs', () => {
  it('hides Progress and Tools before Day 7 is complete', async () => {
    before();
    await render(<AppTabs />);
    expect(tabDisabled('progress')).toBe(true);
    expect(tabDisabled('tools')).toBe(true);
    for (const name of ['index', 'community', 'profile']) expect(tabDisabled(name)).toBe(false);
  });

  it('shows all five tabs once Day 7 is complete', async () => {
    afterDay7();
    await render(<AppTabs />);
    for (const name of ['index', 'progress', 'community', 'tools', 'profile']) expect(tabDisabled(name)).toBe(false);
  });
});

describe('deep links to Progress and Tools', () => {
  it('redirect to Home before Day 7', async () => {
    before();
    await render(<ProgressTab />);
    await render(<ToolsTab />);
    expect(mockRedirects).toEqual(['/', '/']);
    expect(screen.queryByText(after.progress.title)).toBeNull();
  });

  it('open after Day 7', async () => {
    afterDay7();
    await render(<ProgressTab />);
    await render(<ToolsTab />);
    expect(mockRedirects).toEqual([]);
    expect(screen.getByText(after.tools.title)).toBeTruthy();
  });
});

describe('course routes', () => {
  it('open before Day 7', async () => {
    before();
    mockDay = '1';
    await render(<DayRoute />);
    await render(<LessonRoute />);
    expect(mockRedirects).toEqual([]);
    expect(screen.getByText('lesson-runner-1')).toBeTruthy();
  });

  it.each(['0', '1', '6', '7'])('redirect Day %s to Home after Day 7', async (d) => {
    afterDay7();
    mockDay = d;
    await render(<DayRoute />);
    await render(<LessonRoute />);
    expect(mockRedirects).toEqual(['/', '/']);
    expect(screen.queryByText(`lesson-runner-${d}`)).toBeNull();
  });

  it('still open Day 6 and Day 7 on a slip redo', async () => {
    afterDay7();
    actions.redoDays6And7();
    for (const d of ['6', '7']) {
      mockDay = d;
      await render(<LessonRoute />);
      expect(screen.getByText(`lesson-runner-${d}`)).toBeTruthy();
    }
    expect(mockRedirects).toEqual([]);
  });
});

describe('Home', () => {
  it('shows the course before Day 7: day strip and the start button', async () => {
    before();
    await render(<Home />);
    expect(screen.getByText(fill(app.homeProgram.start, { N: 1 }))).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Day 1/ }).length).toBeGreaterThan(0);
  });

  it('hides the course after Day 7 and shows the after-Day-7 Home', async () => {
    afterDay7();
    await render(<Home />);
    expect(screen.queryByText(/^Start Day \d/)).toBeNull();
    expect(screen.queryByText(app.homeProgram.keepGoing)).toBeNull();
    expect(screen.queryAllByRole('button', { name: /^Day \d/ })).toHaveLength(0);
    expect(screen.getByText(app.homeAfter.checkInButton)).toBeTruthy();
  });

  it('brings the course back during a slip redo', async () => {
    afterDay7();
    actions.redoDays6And7();
    await render(<Home />);
    expect(screen.getByText(fill(app.homeProgram.start, { N: 6 }))).toBeTruthy();
  });
});

describe('SOS button', () => {
  it.each([['before', before], ['after', afterDay7]] as const)('stays on Home %s Day 7', async (_n, setup) => {
    setup();
    await render(<Home />);
    expect(screen.getByRole('button', { name: pending.a11y.sosButton })).toBeTruthy();
  });
});

describe('Tools before Day 7 live on Profile', () => {
  it('shows the Tools list on Profile before Day 7', async () => {
    before();
    await render(<ProfileTab />);
    expect(screen.getByText(after.tools.title)).toBeTruthy();
    expect(screen.getByText(after.tools.rows.drink.label)).toBeTruthy();
  });

  it('does not show it after Day 7 (the Tools tab has it)', async () => {
    afterDay7();
    await render(<ProfileTab />);
    expect(screen.queryByText(after.tools.title)).toBeNull();
  });
});
