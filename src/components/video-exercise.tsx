import { useEvent, useEventListener } from 'expo';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Image } from 'expo-image';
import { useNetworkState } from 'expo-network';
import { useFocusEffect } from 'expo-router';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { VIDEO_FILES, videoPlan } from '@/config/videos';
import { generated, days } from '@/content';
import { pending } from '@/content/app-strings';
import type { VideoId, VideoScene } from '@/content/generated-modules';
import { fill, stripPauses, stripSources, type Vars } from '@/logic/copy';
import type { VideoContext } from '@/logic/videos';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Button } from './button';
import { Icon } from './icon';
import { Title, Txt } from './text';

interface Props {
  id: VideoId;
  /** Facts that choose the variant file (safety route, baby flag, redo, taper). Default file when missing. */
  context?: VideoContext;
  vars: Vars;
  onDone: () => void;
  ownRecordingUri?: string;
  hideDone?: boolean;
}

function chapters(scenes: VideoScene[], vars: Vars) {
  let elapsed = 0;
  return scenes.map(({ seconds, onScreen, voice }) => {
    const start = elapsed;
    elapsed += seconds;
    // Filter unresolved placeholders before substitution so user-entered brackets survive.
    const lines = onScreen.split(' / ')
      .filter((line) => line !== '(none)' && [...line.matchAll(/\[([^\]]+)\]/g)].every(([, key]) => vars[key]))
      .map((line) => fill(line, vars));
    return {
      // Only the reasons and the refusal line are drawn over the film. Lines with data
      // ("When data exists, add: ...") stay in the transcript.
      start, end: elapsed, lines, personal: /\[(reason \d|my no line)\]/.test(onScreen),
      isNoLine: onScreen.includes('[my no line]'),
      narration: stripSources(stripPauses(voice)),
      timestamp: `${Math.floor(start / 60)}:${String(start % 60).padStart(2, '0')}`,
    };
  });
}

type Chapters = ReturnType<typeof chapters>;

function setMuted(player: VideoPlayer, muted: boolean) {
  player.muted = muted;
}

// Only allocate a second native player for the personalised version of 7.5.
function Recording({ uri, player, offset }: { uri: string; player: VideoPlayer; offset: number | null }) {
  const voice = useAudioPlayer(uri);
  const { isLoaded, duration } = useAudioPlayerStatus(voice);
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const [failed, setFailed] = useState(false);
  const active = isLoaded && !failed && offset !== null && offset < duration;

  useEffect(() => {
    setMuted(player, active);
  }, [active, player]);

  useEffect(() => {
    if (!active || offset === null || !isPlaying || offset >= duration) {
      if (voice.playing) voice.pause();
      return;
    }
    // Follow scrubbing, without restarting a short recording at every time update.
    if (Math.abs(voice.currentTime - offset) > 0.8) {
      void voice.seekTo(offset).catch(() => setFailed(true));
    }
    if (!voice.playing) voice.play();
  }, [active, isPlaying, voice, offset, duration]);
  return null;
}

type PlayerProps = Omit<Props, 'vars' | 'onDone' | 'context'> & {
  source: string | number;
  offline: boolean;
  timeline: Chapters;
  onFailure: () => void;
  onScene: (index: number) => void;
};

function Cinema({ id, source, offline, timeline, ownRecordingUri, onFailure, onScene }: PlayerProps) {
  const { radius } = useTypography();
  const c = useColors();
  const { height } = useWindowDimensions();
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const player = useVideoPlayer(source, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  useEventListener(player, 'timeUpdate', ({ currentTime }) => setTime(currentTime));
  useEventListener(player, 'playingChange', ({ isPlaying }) => {
    if (isPlaying) setStarted(true);
  });
  const loading = status === 'loading' || status === 'idle';

  useEffect(() => {
    if (status === 'error' || (loading && offline)) {
      onFailure();
      return;
    }
    if (!loading) return;
    const timeout = setTimeout(onFailure, 15000);
    return () => clearTimeout(timeout);
  }, [status, loading, offline, onFailure]);

  useFocusEffect(useCallback(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') player.pause();
    });
    return () => {
      subscription.remove();
      player.pause();
    };
  }, [player]));

  const index = timeline.findIndex((s) => time >= s.start && time < s.end);
  useEffect(() => onScene(index), [index, onScene]);
  const scene = timeline[index];
  const line = scene?.personal
    ? scene.lines[Math.floor((time - scene.start) * scene.lines.length / (scene.end - scene.start))]
    : null;

  return (
    <View style={{ backgroundColor: c.hero, borderRadius: radius.xl, boxShadow: shadows.raised, overflow: 'hidden' }}>
      <View style={{ alignSelf: 'center', aspectRatio: 9 / 16, width: '100%', maxWidth: Math.max(220, Math.min(380, height * 0.35)) }}>
        <VideoView
          player={player}
          style={{ width: '100%', height: '100%' }}
          nativeControls
          // The native fullscreen player cannot display our personalised overlays.
          fullscreenOptions={{ enable: !timeline.some((s) => s.personal && s.lines.length > 0) }}
          surfaceType="textureView"
          contentFit="contain"
          allowsPictureInPicture={false}
          accessibilityLabel={generated.videoCopies[id].title}
        />
        {loading ? (
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, { justifyContent: 'center', alignItems: 'center' }]}>
            <Image source={VIDEO_FILES[id].poster} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
            <ActivityIndicator size="large" color={c.onHero} style={{ backgroundColor: c.hero, borderRadius: radius.full, padding: spacing.md }} />
          </View>
        ) : !started && time === 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={generated.videoCopies[id].title}
            onPress={() => {
              try {
                player.play();
                setStarted(true);
              } catch {
                onFailure();
              }
            }}
            style={[StyleSheet.absoluteFill, { justifyContent: 'center', alignItems: 'center' }]}
          >
            <Image source={VIDEO_FILES[id].poster} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.hero, borderWidth: 2, borderColor: c.onHero, justifyContent: 'center', alignItems: 'center' }}>
              <Icon name="play" size={28} color={c.onHero} />
            </View>
          </Pressable>
        ) : line ? (
          // Cover the film's sample reasons or sample refusal line, leaving the captions visible.
          <View pointerEvents="none" style={{
            position: 'absolute', left: '4%', right: '4%',
            top: scene.isNoLine ? '10%' : '26%', height: scene.isNoLine ? '18%' : '42%',
            justifyContent: 'center', paddingHorizontal: spacing.sm, borderRadius: radius.md, backgroundColor: c.hero,
          }}>
            <Txt variant={scene.isNoLine ? 'label' : 'heading'} tone="onHero" numberOfLines={scene.isNoLine ? 3 : 5}
              adjustsFontSizeToFit style={{ textAlign: 'center' }}>
              {line}
            </Txt>
          </View>
        ) : null}
        {ownRecordingUri && timeline.length >= 8 ? (
          <Recording uri={ownRecordingUri} player={player} offset={index >= 1 && index <= 7 ? time - timeline[1].start : null} />
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.xxs, padding: spacing.sm }} accessible={false}>
        {timeline.map(({ start, end }, i) => (
          <View key={start} style={{ flex: end - start, height: 3, borderRadius: radius.full, backgroundColor: c.onHero, opacity: i === index ? 1 : 0.25 }} />
        ))}
      </View>
    </View>
  );
}

function Transcript({ timeline, index, unavailable }: { timeline: Chapters; index: number; unavailable: boolean }) {
  const { radius } = useTypography();
  const c = useColors();
  const [open, setOpen] = useState(false);
  const expanded = open || unavailable;
  return (
    <View style={{ borderRadius: radius.lg, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, overflow: 'hidden' }}>
      <Pressable
        onPress={() => setOpen((v) => !v)}
        disabled={unavailable}
        accessibilityRole={unavailable ? 'header' : 'button'}
        accessibilityState={{ expanded }}
        style={({ pressed }) => ({
          flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.sm,
          backgroundColor: pressed ? c.surfaceSunk : c.surface,
        })}
      >
        <Txt variant="label" tone="primary" style={{ flex: 1 }}>{pending.video.transcript}</Txt>
        {!unavailable ? (
          <View style={{ transform: [{ rotate: expanded ? '-90deg' : '90deg' }] }}>
            <Icon name="chevronRight" size={18} color={c.primary} />
          </View>
        ) : null}
      </Pressable>
      {expanded ? timeline.map(({ start, lines, narration, timestamp }, i) => (
        <View key={start} style={{
          borderTopWidth: 1, borderColor: c.border, padding: spacing.md, gap: spacing.xs,
          backgroundColor: i === index ? c.primaryTint : c.surface,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            {i === index ? <Icon name="play" size={14} color={c.primary} /> : null}
            <Txt variant="caption" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>{timestamp}</Txt>
          </View>
          {lines.length ? <Txt variant="bodyStrong">{lines.join(' / ')}</Txt> : null}
          <Txt tone="soft" selectable>{narration}</Txt>
        </View>
      )) : null}
    </View>
  );
}

// Keep a bundled session local even if connectivity returns mid-lesson.
function LessonFilm({ id, vars, context, ownRecordingUri, onDone, hideDone }: Props) {
  const { radius } = useTypography();
  const c = useColors();
  const copy = generated.videoCopies[id];
  const timeline = useMemo(() => chapters(copy.scenes, vars), [copy.scenes, vars]);
  const net = useNetworkState();
  const offline = net.isInternetReachable === false || net.isConnected === false;
  // The file is chosen once per lesson visit. Only bundled files that are safe for this user may play offline.
  const [plan] = useState(() => videoPlan(id, context));
  const [mode, setMode] = useState<'remote' | 'local' | 'failed' | 'unavailable'>(() =>
    plan.remote && !offline ? 'remote' : plan.bundled !== null ? 'local' : 'unavailable',
  );
  const source = mode === 'remote' ? plan.remote : plan.bundled;
  const [index, setIndex] = useState(-1);
  const onFailure = useCallback(() => {
    setMode(mode === 'remote' ? (plan.bundled !== null ? 'local' : 'unavailable') : 'failed');
    setIndex(-1);
  }, [mode, plan.bundled]);
  const noVideo = mode === 'failed' || mode === 'unavailable';

  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ gap: spacing.xs }}>
        <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.xs, backgroundColor: c.primaryTint, borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs }}>
          <Icon name="clock" size={15} color={c.primary} />
          <Txt variant="caption" tone="primary">{copy.timeLabel}</Txt>
        </View>
        <Title>{copy.title}</Title>
      </View>
      {!noVideo && source !== null ? (
        <Cinema key={mode} offline={mode === 'remote' && offline} source={source} id={id} ownRecordingUri={ownRecordingUri}
          timeline={timeline} onFailure={onFailure} onScene={setIndex} />
      ) : (
        <View style={{ backgroundColor: c.hero, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md, alignItems: 'center' }}>
          <Image source={VIDEO_FILES[id].poster} style={{ width: 90, aspectRatio: 9 / 16, borderRadius: radius.sm }} accessible={false} />
          {mode === 'unavailable' ? (
            // This user's cut is not on the device and cannot be streamed, and no bundled cut is safe for them.
            <>
              <Txt variant="bodyStrong" tone="onHero" style={{ textAlign: 'center' }}>{plan.remote ? pending.video.offlineTitle : pending.video.notConfigured}</Txt>
              {plan.remote ? <Txt tone="onHero" style={{ textAlign: 'center' }}>{pending.video.offlineBody}</Txt> : null}
            </>
          ) : plan.bundled !== null ? (
            <Button title={pending.video.retry} variant="secondary" onPress={() => setMode('local')} />
          ) : null}
        </View>
      )}
      <Transcript timeline={timeline} index={index} unavailable={noVideo} />
      {!hideDone ? <Button title={copy.button ?? days.VIDEO_DONE} onPress={onDone} /> : null}
    </View>
  );
}

export function VideoExercise(props: Props) {
  return <LessonFilm key={props.id} {...props} />;
}
