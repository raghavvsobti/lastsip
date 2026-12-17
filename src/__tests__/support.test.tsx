import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { requestRecordingPermissionsAsync } from 'expo-audio';
import * as Speech from 'expo-speech';

import { BreathingCircle } from '@/components/breathing';
import { ScriptRecorder } from '@/components/recorder';
import { ScriptPlayer } from '@/components/script-player';
import { app, days, generated } from '@/content';
import { pending } from '@/content/app-strings';

jest.mock('expo-router', () => ({
  useFocusEffect: (callback: () => void) => jest.requireActual('react').useEffect(callback, [callback]),
}));

afterEach(() => {
  jest.useRealTimers();
  jest.clearAllMocks();
});

it('keeps the app voice available after microphone permission fails', async () => {
  jest.mocked(requestRecordingPermissionsAsync).mockRejectedValueOnce(new Error('Unavailable'));
  await render(<ScriptRecorder />);
  await fireEvent.press(screen.getByText(days.day6.record.buttons.record));
  expect(screen.getByText(pending.video.retry)).toBeTruthy();
  await fireEvent.press(screen.getByText(days.day6.record.buttons.appVoice));
  expect(screen.getByText(days.day6.record.replyAppVoice)).toBeTruthy();
});

it('switches to speech if the local recording never starts and stops speech on pause', async () => {
  jest.useFakeTimers();
  const onEnd = jest.fn();
  await render(
    <ScriptPlayer version={generated.cravingScripts[0]} voice="mine" vars={{}} recordingUri="file:///missing.m4a" onEnd={onEnd} />,
  );
  await act(async () => { await jest.advanceTimersByTimeAsync(6000); });
  expect(Speech.speak).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByLabelText(app.sos.pauseLabel));
  expect(Speech.stop).toHaveBeenCalled();
  await act(async () => { await jest.advanceTimersByTimeAsync(60000); });
  expect(onEnd).not.toHaveBeenCalled();
  expect(screen.getByLabelText(pending.a11y.play)).toBeTruthy();
});

it('runs exactly five 5-5-5 rounds after the user starts breathing', async () => {
  jest.useFakeTimers();
  const onFinish = jest.fn();
  await render(<BreathingCircle running={false} onFinish={onFinish} />);
  await act(async () => { await jest.advanceTimersByTimeAsync(10000); });
  await screen.rerender(<BreathingCircle running onFinish={onFinish} />);
  await act(async () => { await jest.advanceTimersByTimeAsync(74000); });
  expect(onFinish).not.toHaveBeenCalled();
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(onFinish).toHaveBeenCalledTimes(1);
});
