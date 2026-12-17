import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useEventListener } from 'expo';
import { Image } from 'expo-image';
import { useNetworkState } from 'expo-network';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { VIDEO_FILES, videoSource } from '@/config/videos';
import { generated, days } from '@/content';
import { pending } from '@/content/app-strings';
import type { VideoId } from '@/content/generated-modules';
import { fill, stripPauses, stripSources, type Vars } from '@/logic/copy';
import { radius, shadows, spacing, useColors } from '@/theme';

import { Button } from './button';
import { Icon } from './icon';
import { Txt } from './text';

interface Props {
  /** The lesson layout pins its own Done button. */
  hideDone?: boolean;
  id: VideoId;
  vars: Vars;
  onDone: () => void;
  /** 7.5 only: the user's own recording plays over scenes 2 to 8 instead of the app voice. */
  ownRecordingUri?: string;
}

function setMuted(player: VideoPlayer, muted: boolean) {
  player.muted = muted;
}

/** Start and end time (seconds) of each scene, from the "Sec" column of the approved scene table. */
function sceneTimes(scenes: { seconds: number }[]) {
  let t = 0;
  return scenes.map((s) => {
    const start = t;
    t += s.seconds;
    return { start, end: t };
  });
}

/**
 * Video exercise: title, time label, the video, and a "Done" button.
 * Videos stream from EXPO_PUBLIC_VIDEO_BASE_URL. Offline (or with no URL set),
 * the poster and the full transcript show instead, and Done still works.
 * Scenes whose on-screen text has personal placeholders ([reason 1], [my no line])
 * get that text drawn over the video, because recorded media never contains personal data.
 */
export function VideoExercise({ id, vars, onDone, ownRecordingUri, hideDone }: Props) {
  const c = useColors();
  const copy = generated.videoCopies[id];
  const source = videoSource(id);
  // Bundled videos play offline. Only a remote URL needs the network.
  const url = typeof source === 'string' ? source : null;
  const net = useNetworkState();
  const offline = net.isInternetReachable === false || net.isConnected === false;
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const times = useMemo(() => sceneTimes(copy.scenes), [copy.scenes]);
  const voicePlayer = useRef<AudioPlayer | null>(null);

  const player = useVideoPlayer(url && offline ? null : source, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });

  useEventListener(player, 'statusChange', ({ status }) => setFailed(status === 'error'));
  useEventListener(player, 'timeUpdate', ({ currentTime }) => setTime(currentTime));

  // Own voice over scenes 2 to 8 of "Your script" (7.5).
  const ownStart = ownRecordingUri && times.length >= 8 ? times[1].start : null;
  const ownEnd = ownRecordingUri && times.length >= 8 ? times[7].end : null;
  useEffect(() => {
    if (ownStart === null || ownEnd === null || !ownRecordingUri) return;
    const inside = time >= ownStart && time < ownEnd;
    setMuted(player, inside);
    const voice = voicePlayer.current ?? (inside ? createAudioPlayer(ownRecordingUri) : null);
    if (voice && !voicePlayer.current) voicePlayer.current = voice;
    if (!voice) return;
    if (inside && player.playing && !voice.playing) voice.play();
    if ((!inside || !player.playing) && voice.playing) voice.pause();
  }, [time, ownStart, ownEnd, ownRecordingUri, player]);
  useEffect(() => () => voicePlayer.current?.remove(), []);

  const sceneIndex = times.findIndex((t) => time >= t.start && time < t.end);
  const scene = sceneIndex >= 0 ? copy.scenes[sceneIndex] : undefined;
  const overlay =
    scene && /\[[^\]]+\]/.test(scene.onScreen)
      ? scene.onScreen
          .split(' / ')
          .map((part) => fill(part, vars))
          .filter((part) => !/\[[^\]]+\]/.test(part))
      : [];

  const unavailable = (url !== null && offline) || failed;
  const poster = VIDEO_FILES[id].poster;

  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ gap: spacing.xxs }}>
        <Txt variant="title" accessibilityRole="header">
          {copy.title}
        </Txt>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Icon name="clock" size={16} color={c.textMuted} />
          <Txt variant="caption" tone="muted">
            {copy.timeLabel}
          </Txt>
        </View>
      </View>

      <View style={{ height: 440, aspectRatio: 9 / 16, alignSelf: 'center', boxShadow: shadows.raised, borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.hero }}>
        {unavailable ? (
          poster ? <Image source={poster} style={{ position: 'absolute', inset: 0 }} contentFit="cover" accessibilityIgnoresInvertColors /> : null
        ) : (
          <>
            <VideoView
              player={player}
              style={{ flex: 1 }}
              nativeControls
              contentFit="contain"
              allowsPictureInPicture={false}
              accessibilityLabel={copy.title}
            />
            {overlay.length ? (
              <View pointerEvents="none" style={{ position: 'absolute', left: spacing.md, right: spacing.md, top: '30%', gap: spacing.sm }}>
                {overlay.map((line) => (
                  <Txt key={line} variant="title" style={{ color: '#FFFCF7', textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.5)', textShadowRadius: 8 }}>
                    {line}
                  </Txt>
                ))}
              </View>
            ) : null}
          </>
        )}
      </View>

      {unavailable ? (
        <View style={{ flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg, backgroundColor: c.surface, alignItems: 'flex-start' }}>
          <Icon name="wifiOff" color={c.textSoft} size={22} />
          <View style={{ flex: 1, gap: spacing.xs }}>
            <Txt variant="bodyStrong">{pending.video.offlineTitle}</Txt>
            <Txt variant="caption" tone="soft">
              {pending.video.offlineBody}
            </Txt>
            {source ? (
              <Button
                size="md"
                title={pending.video.retry}
                variant="secondary"
                onPress={() => {
                  setFailed(false);
                  player.replace(source);
                }}
              />
            ) : null}
          </View>
        </View>
      ) : null}

      <Pressable
        onPress={() => setShowTranscript((v) => !v)}
        accessibilityRole="button"
        accessibilityState={{ expanded: showTranscript || unavailable }}
        style={{ minHeight: 44, justifyContent: 'center' }}
      >
        <Txt variant="label" tone="primary">
          {pending.video.transcript}
        </Txt>
      </Pressable>
      {showTranscript || unavailable ? (
        <View style={{ gap: spacing.sm }}>
          {copy.scenes.map((s) => (
            <View key={s.scene} style={{ gap: spacing.xxs }}>
              {s.onScreen !== '(none)' ? (
                <Txt variant="label">{s.onScreen.split(' / ').map((p) => fill(p, vars)).join(' / ')}</Txt>
              ) : null}
              <Txt variant="callout" tone="soft">
                {stripSources(stripPauses(s.voice))}
              </Txt>
            </View>
          ))}
        </View>
      ) : null}

      {hideDone ? null : <Button title={copy.button ?? days.VIDEO_DONE} onPress={onDone} />}
    </View>
  );
}
