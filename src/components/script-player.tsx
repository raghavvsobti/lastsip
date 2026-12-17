import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { app } from '@/content';
import { pending } from '@/content/app-strings';
import type { CravingScriptVersion } from '@/content/generated-modules';
import { fill, stripPauses, stripSources, type Vars } from '@/logic/copy';
import { scriptSeconds, speechSeconds } from '@/logic/scripts';
import type { Voice } from '@/store/state';
import { spacing, useColors, useTypography } from '@/theme';

import { Card } from './card';
import { Icon } from './icon';
import { Txt } from './text';

function fmt(seconds: number) {
  const whole = Math.max(0, Math.round(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/** Fills a "Screen:" line; returns null when it still has an empty placeholder (those lines are hidden). */
export function screenLine(line: string, vars: Vars): string[] {
  return line
    .split(' / ')
    .map((part) => fill(part, vars))
    .filter((part) => !/\[[^\]]+\]/.test(part) && part.trim() !== '');
}

async function pickVoice(voice: Voice): Promise<string | undefined> {
  if (voice === 'mine') return undefined;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const english = voices.filter((v) => v.language?.startsWith('en'));
    const match = english.find((v) => new RegExp(voice === 'male' ? '\\bmale\\b' : 'female', 'i').test(`${v.identifier} ${v.name}`));
    return match?.identifier;
  } catch {
    return undefined;
  }
}

/**
 * Plays a craving script: text on screen line by line, the voice from the app
 * (text to speech stands in for the recorded app voice) or the user's own
 * recording. Personal data is never spoken; it only appears in the screen lines.
 */
export function ScriptPlayer({
  version,
  vars,
  voice,
  recordingUri,
  onEnd,
}: {
  version: CravingScriptVersion;
  vars: Vars;
  voice: Voice;
  recordingUri?: string;
  onEnd: () => void;
}) {
  const { radius } = useTypography();
  const c = useColors();
  const [failed, setFailed] = useState(false);
  const own = !failed && voice === 'mine' && !!recordingUri && version.id === 'script1A';
  const [line, setLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const total = useMemo(() => scriptSeconds(version.lines), [version]);
  const player = useAudioPlayer(own ? recordingUri : null);
  const status = useAudioPlayerStatus(player);
  const [ended, setEnded] = useState(false);
  const completed = useRef(false);
  const nextSegment = useRef(0);

  // The SOS route remains mounted underneath the emergency flow.
  useFocusEffect(useCallback(() => () => setPaused(true), []));

  const finish = () => {
    if (completed.current) return;
    completed.current = true;
    setEnded(true);
    onEnd();
  };

  // App voice: speak each segment, then wait for its pause, line by line.
  useEffect(() => {
    if (own || paused || ended) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      const id = await pickVoice(voice);
      for (let l = line; l < version.lines.length && !cancelled; l++) {
        setLine(l);
        const segments = version.lines[l].segments;
        for (let i = nextSegment.current; i < segments.length; i++) {
          if (cancelled) return;
          const seg = segments[i];
          const duration = speechSeconds(seg.text);
          // Keep the line readable even on devices with no speech engine.
          const spoken = await new Promise<boolean>((resolve) => {
            timer = setTimeout(() => resolve(false), (duration * 2 + 5) * 1000);
            try {
              Speech.speak(stripSources(seg.text), {
                voice: id, rate: 0.9, onDone: () => resolve(true),
                onStopped: () => resolve(false), onError: () => resolve(false),
              });
            } catch {
              resolve(false);
            }
          });
          clearTimeout(timer);
          if (cancelled) return;
          await new Promise<void>((resolve) => {
            timer = setTimeout(resolve, (seg.pauseAfter + (spoken ? 0 : duration)) * 1000);
          });
          if (cancelled) return;
          nextSegment.current = i + 1;
          setElapsed((e) => e + duration + seg.pauseAfter);
        }
        nextSegment.current = 0;
      }
      if (!cancelled) finish();
    };
    void run();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      void Speech.stop().catch(() => undefined);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [own, paused, version, ended, voice]);

  // Own recording: play it and move the on-screen line along in proportion.
  useEffect(() => {
    if (!own || ended) return;
    try {
      if (paused) player.pause();
      else player.play();
    } catch {
      // Native playback may fail before the first status event arrives.
      queueMicrotask(() => setFailed(true));
    }
  }, [own, paused, player, ended]);
  useEffect(() => {
    if (!own || paused || ended || status.didJustFinish) return;
    if (status.error || !status.playing) {
      const timer = setTimeout(() => setFailed(true), status.error ? 0 : 6000);
      return () => clearTimeout(timer);
    }
  }, [own, paused, ended, status.error, status.playing, status.didJustFinish]);
  const ownLine = useMemo(() => {
    if (!own || !status.duration) return 0;
    const share = status.currentTime / status.duration;
    let acc = 0;
    for (let i = 0; i < version.lines.length; i++) {
      acc += scriptSeconds([version.lines[i]]) / total;
      if (share < acc) return i;
    }
    return version.lines.length - 1;
  }, [own, status.currentTime, status.duration, total, version]);
  useEffect(() => {
    if (own && status.didJustFinish) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [own, status.didJustFinish]);

  const shown = own ? ownLine : line;
  const current = version.lines[shown];
  const duration = own && status.duration ? status.duration : total;
  const left = ended ? 0 : Math.max(0, duration - (own ? status.currentTime : elapsed));
  const progress = duration > 0 ? Math.max(0, 1 - left / duration) : 0;
  const extras = current.screen.flatMap((s) => screenLine(s, vars));

  return (
    <Card style={{ gap: spacing.lg, padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <Pressable
          onPress={() => setPaused((p) => !p)}
          accessibilityRole="button"
          accessibilityLabel={paused ? pending.a11y.play : app.sos.pauseLabel}
          disabled={ended}
          accessibilityState={{ disabled: ended }}
          style={({ pressed }) => ({
            width: 56, height: 56, borderRadius: 28, backgroundColor: pressed ? c.primaryPressed : c.primary,
            alignItems: 'center', justifyContent: 'center',
          })}
        >
          <Icon name={ended ? 'check' : paused ? 'play' : 'pause'} color={c.onPrimary} />
        </Pressable>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Txt variant="label" tone="soft" style={{ fontVariant: ['tabular-nums'] }}>
            {fill(own ? app.sos.playerMine : app.sos.playerApp, { 'time left': fmt(left) })}
          </Txt>
          <View style={{ height: 24, flexDirection: 'row', alignItems: 'center', gap: 2 }}>
            {Array.from({ length: 36 }, (_, i) => (
              <View
                key={i}
                style={{
                  height: 4 + 20 * Math.abs(Math.sin(i * 0.46) * Math.cos(i * 0.87)),
                  flex: 1, borderRadius: radius.full, backgroundColor: i < progress * 36 ? c.primary : c.border,
                }}
              />
            ))}
          </View>
        </View>
      </View>
      <View accessibilityLiveRegion="polite" style={{ minHeight: 190, gap: spacing.md }}>
        <Txt variant="title">{stripSources(stripPauses(current.voice))}</Txt>
        {extras.map((x, i) => (
          <View key={i} style={{ backgroundColor: c.primaryTint, borderRadius: radius.md, padding: spacing.md }}>
            <Txt variant="heading" style={{ color: c.onPrimaryTint }}>{x}</Txt>
          </View>
        ))}
      </View>
    </Card>
  );
}
