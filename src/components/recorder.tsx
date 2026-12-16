import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useState } from 'react';
import { View } from 'react-native';

import { days, generated } from '@/content';
import { stripPauses, stripSources } from '@/logic/copy';
import { saveRecording } from '@/services/recording';
import { setState } from '@/store';
import { spacing, useColors } from '@/theme';

import { Button } from './button';
import { Bullets } from './copy-text';
import { Card } from './card';
import { Reply } from './controls';
import { Txt } from './text';


/**
 * 6.4 Record your script: the user reads Script 1, Version A (voice lines only;
 * "Screen:" lines are not read out). Saved locally and played when they tap SOS.
 */
export function ScriptRecorder({ onFinished }: { onFinished?: () => void }) {
  const c = useColors();
  const r = days.day6.record;
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const status = useAudioRecorderState(recorder);
  const [tempUri, setTempUri] = useState<string | null>(null);
  const [reply, setReply] = useState<string | null>(null);
  const player = useAudioPlayer(tempUri);
  const script = generated.cravingScripts.find((s) => s.id === 'script1A')!;

  const start = async () => {
    const perm = await requestRecordingPermissionsAsync();
    if (!perm.granted) return;
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    setTempUri(null);
    await recorder.prepareToRecordAsync();
    recorder.record();
  };

  const stop = async () => {
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    setTempUri(recorder.uri);
  };

  const save = () => {
    if (!tempUri) return;
    const uri = saveRecording(tempUri);
    setState({ recordingUri: uri, voice: 'mine' });
    setReply(r.replySaved);
  };

  const useAppVoice = () => {
    setState((s) => ({ voice: s.voice === 'mine' ? 'female' : s.voice }));
    setReply(r.replyAppVoice);
  };

  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="bodyLarge">{r.intro}</Txt>
      <Bullets items={r.tips} variant="callout" />
      <Card style={{ gap: spacing.sm }}>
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
            <Button title={r.buttons.stop} icon="stop" variant="primary" onPress={() => void stop()} />
          ) : tempUri ? (
            <>
              <Button title={r.buttons.play} icon="play" variant="secondary" onPress={() => { player.seekTo(0); player.play(); }} />
              <Button title={r.buttons.again} icon="mic" variant="secondary" onPress={() => void start()} />
              <Button title={r.buttons.save} onPress={save} />
            </>
          ) : (
            <Button title={r.buttons.record} icon="mic" onPress={() => void start()} />
          )}
          <Button title={r.buttons.appVoice} variant="ghost" onPress={useAppVoice} />
        </View>
      )}
    </View>
  );
}
