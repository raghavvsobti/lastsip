import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { app } from '@/content';
import { pending } from '@/content/app-strings';
import type { CravingScriptVersion } from '@/content/generated-modules';
import { fill, stripPauses, stripSources, type Vars } from '@/logic/copy';
import { scriptSeconds, speechSeconds } from '@/logic/scripts';
import type { Voice } from '@/store/state';
import { radius, shadows, spacing, useColors } from '@/theme';

import { Icon } from './icon';
import { Txt } from './text';

const fmt = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.max(0, Math.round(secs % 60))).padStart(2, '0')}`;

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
  const c = useColors();
  const own = voice === 'mine' && !!recordingUri && version.id === 'script1A';
  const [line, setLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const total = useMemo(() => scriptSeconds(version.lines), [version]);
  const player = useAudioPlayer(own ? recordingUri : null);
  const status = useAudioPlayerStatus(player);
  const ended = useRef(false);

  const finish = () => {
    if (ended.current) return;
    ended.current = true;
    onEnd();
  };

  // App voice: speak each segment, then wait for its pause, line by line.
  useEffect(() => {
    if (own || paused) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      const id = await pickVoice(voice);
      for (let l = line; l < version.lines.length && !cancelled; l++) {
        setLine(l);
        for (const seg of version.lines[l].segments) {
          if (cancelled) return;
          await new Promise<void>((resolve) =>
            Speech.speak(stripSources(seg.text), { voice: id, rate: 0.9, onDone: resolve, onStopped: resolve, onError: () => resolve() }),
          );
          if (cancelled) return;
          await new Promise<void>((resolve) => {
            timer = setTimeout(resolve, seg.pauseAfter * 1000);
          });
          setElapsed((e) => e + speechSeconds(seg.text) + seg.pauseAfter);
        }
      }
      if (!cancelled) finish();
    };
    void run();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      void Speech.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [own, paused, version]);

  // Own recording: play it and move the on-screen line along in proportion.
  useEffect(() => {
    if (!own) return;
    if (paused) player.pause();
    else player.play();
  }, [own, paused, player]);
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
  const left = own ? Math.max(0, (status.duration || total) - status.currentTime) : Math.max(0, total - elapsed);
  const extras = current.screen.flatMap((s) => screenLine(s, vars));

  return (
    <View style={{ gap: spacing.lg }}>
      <View accessibilityLiveRegion="polite" style={{ minHeight: 220, gap: spacing.md }}>
        <Txt variant="title" style={{ fontFamily: 'BricolageGrotesque_500Medium', fontSize: 30, lineHeight: 38 }}>
          {stripSources(stripPauses(current.voice))}
        </Txt>
        {extras.map((x) => (
          <View key={x} style={{ backgroundColor: c.winSoft, borderRadius: radius.md, padding: spacing.md }}>
            <Txt variant="heading" style={{ color: c.onWinSoft }}>
              {x}
            </Txt>
          </View>
        ))}
      </View>
      <View style={{ height: 4, borderRadius: 2, backgroundColor: c.surfaceSunk, overflow: 'hidden' }}>
        <View style={{ width: `${Math.min(100, Math.max(0, (1 - left / Math.max(1, own ? status.duration || total : total)) * 100))}%`, height: '100%', backgroundColor: c.primary }} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <Pressable
          onPress={() => setPaused((p) => !p)}
          accessibilityRole="button"
          accessibilityLabel={paused ? pending.a11y.play : app.sos.pauseLabel}
          style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center', boxShadow: shadows.button }}
        >
          <Icon name={paused ? 'play' : 'pause'} color={c.onPrimary} />
        </Pressable>
        <Txt variant="label" tone="soft" style={{ fontVariant: ['tabular-nums'] }}>
          {fill(own ? app.sos.playerMine : app.sos.playerApp, { 'time left': fmt(left) })}
        </Txt>
      </View>
    </View>
  );
}
