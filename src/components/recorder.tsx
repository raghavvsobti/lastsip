import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { days, generated } from '@/content';
import { pending } from '@/content/app-strings';
import { stripPauses, stripSources } from '@/logic/copy';
import { saveRecording } from '@/services/recording';
import { setState } from '@/store';
import { spacing, useColors } from '@/theme';

import { Button } from './button';
import { Bullets } from './copy-text';
import { Card } from './card';
import { Reply } from './controls';
import { Icon } from './icon';
import { Txt } from './text';

async function resetAudio() {
  try {
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
  } catch {
    // The native audio session may already be gone.
  }
}

/**
 * 6.4 Record your script: the user reads Script 1, Version A (voice lines only;
 * "Screen:" lines are not read out). Saved locally and played when they tap SOS.
 */
export function ScriptRecorder({ onFinished }: { onFinished?: () => void }) {
  const c = useColors();
  const r = days.day6.record;
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const status = useAudioRecorderState(recorder, 100);
  const [tempUri, setTempUri] = useState<string | null>(null);
  const [reply, setReply] = useState<string | null>(null);
  const player = useAudioPlayer(tempUri);
  const script = generated.cravingScripts.find((s) => s.id === 'script1A')!;

  const mounted = useRef(false);
  const busy = useRef(false);
  const [pendingAudio, setPendingAudio] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      // useAudioRecorder releases its native recorder on unmount.
      void resetAudio();
    };
  }, []);

  const perform = async (operation: () => Promise<void> | void) => {
    if (busy.current) return;
    busy.current = true;
    setPendingAudio(true);
    setFailed(false);
    try {
      await operation();
    } catch {
      await resetAudio();
      if (mounted.current) setFailed(true);
    } finally {
      busy.current = false;
      if (mounted.current) setPendingAudio(false);
    }
  };

  const start = async () => {
    if (recorder.isRecording) return;
    if (tempUri) player.pause();
    const perm = await requestRecordingPermissionsAsync();
    if (!mounted.current) return;
    if (!perm.granted) {
      setFailed(true);
      return;
    }
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    if (!mounted.current) return resetAudio();
    await recorder.prepareToRecordAsync();
    if (!mounted.current) return resetAudio();
    recorder.record();
    setTempUri(null);
  };

  const stop = async () => {
    await recorder.stop();
    await resetAudio();
    if (!mounted.current) return;
    setTempUri(recorder.uri);
    setFailed(!recorder.uri);
  };

  const play = async () => {
    await player.seekTo(0);
    if (mounted.current) player.play();
  };

  const save = () => {
    if (!tempUri) return;
    player.pause();
    const uri = saveRecording(tempUri);
    setState({ recordingUri: uri, voice: 'mine' });
    setReply(r.replySaved);
  };

  const useAppVoice = () => {
    if (recorder.isRecording) return;
    if (tempUri) player.pause();
    setState((s) => ({ voice: s.voice === 'mine' ? 'female' : s.voice }));
    setReply(r.replyAppVoice);
  };

  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="bodyLarge">{r.intro}</Txt>
      <Bullets items={r.tips} variant="callout" />
      {!reply && !status.isRecording && !tempUri ? (
        <Button title={failed ? pending.video.retry : r.buttons.record} loading={pendingAudio} icon="mic" onPress={() => void perform(start)} />
      ) : null}
      <Card tone={status.isRecording ? 'tint' : 'surface'} style={{ gap: spacing.md }}>
        {status.isRecording ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="mic" color={c.primary} />
            <Txt variant="label" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
              {Math.floor(status.durationMillis / 60000)}:{String(Math.floor(status.durationMillis / 1000) % 60).padStart(2, '0')}
            </Txt>
          </View>
        ) : null}
        {script.lines.map((l, i) => (
          <Txt key={i} variant="bodyLarge" style={{ color: status.isRecording ? c.text : c.textSoft }}>
            {stripSources(stripPauses(l.voice))}
          </Txt>
        ))}
      </Card>
      {reply ? (
        <>
          <Reply text={reply} />
          {onFinished ? <Button title={days.VIDEO_DONE} onPress={onFinished} /> : null}
        </>
      ) : (
        <View style={{ gap: spacing.sm }}>
          {status.isRecording ? (
            <Button title={r.buttons.stop} icon="stop" loading={pendingAudio} onPress={() => void perform(stop)} />
          ) : tempUri ? (
            <>
              <Button title={r.buttons.play} icon="play" variant="secondary" disabled={pendingAudio} onPress={() => void perform(play)} />
              <Button title={r.buttons.again} icon="mic" variant="secondary" disabled={pendingAudio} onPress={() => void perform(start)} />
              <Button title={r.buttons.save} disabled={pendingAudio} onPress={() => void perform(save)} />
            </>
          ) : null}
          {!status.isRecording ? (
            <Button title={r.buttons.appVoice} disabled={pendingAudio} variant="ghost" onPress={() => void perform(useAppVoice)} />
          ) : null}
        </View>
      )}
    </View>
  );
}
