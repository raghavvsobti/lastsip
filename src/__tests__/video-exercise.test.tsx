import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useNetworkState } from 'expo-network';
import { useVideoPlayer } from 'expo-video';

import { VideoExercise } from '@/components/video-exercise';
import { VIDEO_FILES } from '@/config/videos';
import { days, generated } from '@/content';
import { pending } from '@/content/app-strings';

jest.mock('@/config/env', () => ({ env: { videoBaseUrl: 'https://cdn.example.org' } }));
jest.mock('expo-network', () => ({ useNetworkState: jest.fn() }));
jest.mock('expo-router', () => ({ useFocusEffect: jest.requireActual('react').useEffect }));
jest.mock('expo-video', () => ({ useVideoPlayer: jest.fn(), VideoView: () => null }));

const listeners = new Map<string, (event: object) => void>();
const player = {
  status: 'readyToPlay',
  pause: jest.fn(),
  play: jest.fn(),
  addListener(name: string, callback: (event: object) => void) {
    listeners.set(name, callback);
    return { remove: () => listeners.delete(name) };
  },
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(useNetworkState).mockReturnValue({ isConnected: true });
  jest.mocked(useVideoPlayer).mockReturnValue(player as unknown as ReturnType<typeof useVideoPlayer>);
});

it('falls back to the bundled no-drink cut, then offers the transcript and retry', async () => {
  const done = jest.fn();
  const file = VIDEO_FILES.lastSipNoDrink;
  await render(<VideoExercise id="lastSipNoDrink" vars={{ 'reason 1': 'my family' }} onDone={done} />);
  expect(useVideoPlayer).toHaveBeenLastCalledWith(`https://cdn.example.org/${file.file}`, expect.any(Function));
  await act(() => listeners.get('statusChange')!({ status: 'error' }));
  expect(useVideoPlayer).toHaveBeenLastCalledWith(file.bundled, expect.any(Function));
  expect(player.pause).toHaveBeenCalled();
  await act(() => listeners.get('statusChange')!({ status: 'error' }));
  expect(screen.getByText('my family')).toBeTruthy();
  expect(screen.queryByText(/\[reason/)).toBeNull();
  await fireEvent.press(screen.getByText(pending.video.retry));
  expect(screen.queryByText(pending.video.retry)).toBeNull();
  await fireEvent.press(screen.getByText(generated.videoCopies.lastSipNoDrink.button ?? days.VIDEO_DONE));
  expect(done).toHaveBeenCalledTimes(1);
});

it('plays locally offline and reveals a timestamped transcript on demand', async () => {
  jest.mocked(useNetworkState).mockReturnValue({ isConnected: false });
  await render(<VideoExercise id="trap" vars={{}} onDone={jest.fn()} />);
  expect(useVideoPlayer).toHaveBeenLastCalledWith(VIDEO_FILES.trap.bundled, expect.any(Function));
  expect(screen.queryByText('0:00')).toBeNull();
  await fireEvent.press(screen.getByText(pending.video.transcript));
  expect(screen.getByText('0:00')).toBeTruthy();
  expect(screen.getByText('0:21')).toBeTruthy();
  expect(screen.queryByText(/\(pause|\[NHS\]/)).toBeNull();
});

it('shows only the current personal reason and switches to the chosen refusal line on seek', async () => {
  const vars = { 'reason 1': 'Rest [and sleep]', 'reason 2': 'Time', 'my no line': 'No thanks' };
  await render(<VideoExercise id="yourScript" vars={vars} onDone={jest.fn()} />);
  await act(() => listeners.get('timeUpdate')!({ currentTime: 54 }));
  expect(screen.getByText(vars['reason 1'])).toBeTruthy();
  expect(screen.queryByText(vars['reason 2'])).toBeNull();
  await act(() => listeners.get('timeUpdate')!({ currentTime: 60 }));
  expect(screen.getByText(vars['reason 2'])).toBeTruthy();
  await act(() => listeners.get('timeUpdate')!({ currentTime: 74 }));
  expect(screen.getByText('My line: No thanks')).toBeTruthy();
  expect(screen.queryByText(vars['reason 2'])).toBeNull();
});

it('starts from the poster and leaves the lesson action to the pinned footer', async () => {
  await render(<VideoExercise id="trap" vars={{}} hideDone onDone={jest.fn()} />);
  const copy = generated.videoCopies.trap;
  expect(screen.queryByText(copy.button ?? days.VIDEO_DONE)).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: copy.title }));
  expect(player.play).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('button', { name: copy.title })).toBeNull();
});
