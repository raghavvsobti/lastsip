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
  expect(screen.getByText('0:08')).toBeTruthy();
  expect(screen.queryByText(/\(pause|\[NHS\]/)).toBeNull();
});

it('shows only the current personal reason and switches to the chosen refusal line on seek', async () => {
  const vars = { 'reason 1': 'Rest [and sleep]', 'reason 2': 'Time', 'my no line': 'No thanks' };
  await render(<VideoExercise id="yourScript" vars={vars} onDone={jest.fn()} />);
  await act(() => listeners.get('timeUpdate')!({ currentTime: 59 }));
  expect(screen.getByText(vars['reason 1'])).toBeTruthy();
  expect(screen.queryByText(vars['reason 2'])).toBeNull();
  await act(() => listeners.get('timeUpdate')!({ currentTime: 65 }));
  expect(screen.getByText(vars['reason 2'])).toBeTruthy();
  await act(() => listeners.get('timeUpdate')!({ currentTime: 80 }));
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

describe('variant files', () => {
  const { emptyAnswers } = jest.requireActual('@/logic/safety') as typeof import('@/logic/safety');
  const withdrawal = { input: { audit: [4, 3, 3] as [number, number, number], answers: emptyAnswers() } };
  const pregnant = { input: { audit: [3, 1, 0] as [number, number, number], answers: { ...emptyAnswers(), s7: ['pregnant' as const] } } };

  it('streams the withdrawal cut and falls back to the bundled default when it fails', async () => {
    await render(<VideoExercise id="firstNo" context={withdrawal} vars={{}} onDone={jest.fn()} />);
    expect(useVideoPlayer).toHaveBeenLastCalledWith('https://cdn.example.org/Day5_Your_first_no__withdrawal.mp4', expect.any(Function));
    await act(() => listeners.get('statusChange')!({ status: 'error' }));
    expect(useVideoPlayer).toHaveBeenLastCalledWith(VIDEO_FILES.firstNo.bundled, expect.any(Function));
  });

  it('shows the transcript and no player when a pregnant user has no safe bundled 2.2 and the stream fails', async () => {
    await render(<VideoExercise id="gives" context={pregnant} vars={{}} onDone={jest.fn()} />);
    expect(useVideoPlayer).toHaveBeenLastCalledWith('https://cdn.example.org/Day2_What_alcohol_gives_you__nodrink.mp4', expect.any(Function));
    await act(() => listeners.get('statusChange')!({ status: 'error' }));
    expect(screen.getByText(pending.video.offlineTitle)).toBeTruthy();
    expect(screen.getByText('0:00')).toBeTruthy();
    expect(screen.queryByText(pending.video.retry)).toBeNull();
  });

  it('plays Sam\u2019s heavy-slip cut from the host and ends on the doctor card', async () => {
    const copy = generated.videoCopies.samsSlipHeavy;
    await render(<VideoExercise id="samsSlipHeavy" vars={{}} onDone={jest.fn()} />);
    expect(useVideoPlayer).toHaveBeenLastCalledWith('https://cdn.example.org/Sams_slip__heavy.mp4', expect.any(Function));
    expect(copy.button).toBe('Find a doctor');
    expect(copy.scenes.map((s) => s.seconds).reduce((a, b) => a + b, 0)).toBe(122);
    expect(generated.videoCopies.samsSlipDay30.scenes[9].onScreen).toBe('Tonight: check this thought');
    expect(generated.videoCopies.samsSlip.button).toBe('Make my 24-hour plan');
  });

  it('draws no overlay over scenes whose text only adds data lines', async () => {
    await render(<VideoExercise id="wave" vars={{ 'reason 1': 'Sleep' }} onDone={jest.fn()} />);
    await act(() => listeners.get('playingChange')!({ isPlaying: true }));
    await act(() => listeners.get('timeUpdate')!({ currentTime: 60 }));
    expect(screen.queryByText('It passes.')).toBeNull();
    await act(() => listeners.get('timeUpdate')!({ currentTime: 128 }));
    expect(screen.getByText('Sleep')).toBeTruthy();
  });
});
