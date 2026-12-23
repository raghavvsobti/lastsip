import { render, screen } from '@testing-library/react-native';
import { useNetworkState } from 'expo-network';
import { useVideoPlayer } from 'expo-video';

import { VideoExercise } from '@/components/video-exercise';
import { BUNDLED, VIDEO_FILES } from '@/config/videos';
import { pending } from '@/content/app-strings';
import { emptyAnswers } from '@/logic/safety';

// No EXPO_PUBLIC_VIDEO_BASE_URL: variants use the safe bundled file, or no video.
jest.mock('@/config/env', () => ({ env: { videoBaseUrl: '' } }));
jest.mock('expo-network', () => ({ useNetworkState: jest.fn() }));
jest.mock('expo-router', () => ({ useFocusEffect: jest.requireActual('react').useEffect }));
jest.mock('expo-video', () => ({ useVideoPlayer: jest.fn(), VideoView: () => null }));

const player = { status: 'readyToPlay', pause: jest.fn(), play: jest.fn(), addListener: () => ({ remove: () => undefined }) };
const audit = (a: [number, number, number]) => a;

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(useNetworkState).mockReturnValue({ isConnected: true });
  jest.mocked(useVideoPlayer).mockReturnValue(player as unknown as ReturnType<typeof useVideoPlayer>);
});

it('plays the bundled default for a 3.1 doctor variant', async () => {
  const context = { input: { audit: audit([4, 3, 3]), answers: emptyAnswers() } };
  await render(<VideoExercise id="body" context={context} vars={{}} onDone={jest.fn()} />);
  expect(useVideoPlayer).toHaveBeenLastCalledWith(VIDEO_FILES.body.bundled, expect.any(Function));
});

it('plays the bundled no-drink cut of 1.1 to a pregnant user', async () => {
  const context = { input: { audit: audit([3, 1, 0]), answers: { ...emptyAnswers(), s7: ['pregnant' as const] } } };
  await render(<VideoExercise id="trap" context={context} vars={{}} onDone={jest.fn()} />);
  expect(useVideoPlayer).toHaveBeenLastCalledWith(BUNDLED['Day1_The_trap__nodrink.mp4'], expect.any(Function));
});

it('shows the transcript, not the default 2.2, to a pregnant user', async () => {
  const context = { input: { audit: audit([3, 1, 0]), answers: { ...emptyAnswers(), s7: ['pregnant' as const] } } };
  await render(<VideoExercise id="gives" context={context} vars={{}} onDone={jest.fn()} />);
  expect(useVideoPlayer).not.toHaveBeenCalled();
  expect(screen.getByText(pending.video.notConfigured)).toBeTruthy();
  expect(screen.getByText('0:00')).toBeTruthy();
});

it('plays Sam\u2019s slip-flow cut for the hosted Day 30 variant', async () => {
  await render(<VideoExercise id="samsSlipDay30" vars={{}} onDone={jest.fn()} />);
  expect(useVideoPlayer).toHaveBeenLastCalledWith(VIDEO_FILES.samsSlip.bundled, expect.any(Function));
});
