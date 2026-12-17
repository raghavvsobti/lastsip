import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, ScrollView, useColorScheme, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { SosButton } from '@/components/sos-button';
import { Txt } from '@/components/text';
import { useToast } from '@/components/toast';
import { env } from '@/config/env';
import { after, app, support } from '@/content';
import { dev, pending } from '@/content/app-strings';
import { useDevTap, useDevTapKeyed } from '@/hooks/use-dev-tap';
import { useNow } from '@/hooks/use-now';
import { Art, DAY_ART } from '@/illustrations';
import { fill, reasonsStrip } from '@/logic/copy';
import { dayStatus, timeUntil, type ProgramDay } from '@/logic/program';
import { DAY, localDateKey, parseClock } from '@/logic/time';
import { pendingMilestones } from '@/logic/timeline';
import { getState, useApp } from '@/store';
import { derive } from '@/store/derived';
import { devActions } from '@/store/dev-actions';
import { radius, shadows, spacing, useColors } from '@/theme';

import { DAYS, dayMinutes } from './lesson/steps';

const formatDate = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);

/** The 7-day ring: apricot arc for days done, the signature medal colours. */
function Ring({ done, size = 64 }: { done: number; size?: number }) {
  const c = useColors();
  const stroke = 6;
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  const label = fill(app.homeProgram.progress, { 'days done': done });
  return (
    <View style={{ width: size, height: size }} accessible accessibilityRole="progressbar" accessibilityLabel={label}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.surfaceSunk} strokeWidth={stroke} />
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.win} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(len * done) / 7} ${len}`} />
      </Svg>
      <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Txt variant="label" style={{ fontVariant: ['tabular-nums'] }}>
          {label}
        </Txt>
      </View>
    </View>
  );
}

function DayStrip({ current, now, onDevOpen }: { current: ProgramDay; now: number; onDevOpen: (d: ProgramDay) => void }) {
  const c = useColors();
  const program = useApp((s) => derive(s, now).program);
  const devTap = useDevTapKeyed<ProgramDay>(onDevOpen);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {([1, 2, 3, 4, 5, 6, 7] as ProgramDay[]).map((d) => {
        const st = dayStatus(d, program, now);
        const locked = st.kind !== 'open' && st.kind !== 'done';
        const label = fill(st.kind === 'done' ? pending.a11y.dayDone : d === current ? pending.a11y.dayToday : pending.a11y.dayLocked, { N: d });
        return (
          <Pressable
            key={d}
            onPress={() => (locked ? devTap(d) : router.push(`/day/${d}`))}
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={4}
            style={{ alignItems: 'center', gap: 4, minWidth: 40, minHeight: 48 }}
          >
            {st.kind === 'done' ? (
              <BadgeArt earned size={38} />
            ) : (
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: d === current ? 2 : 1,
                  borderColor: d === current ? c.primary : c.border,
                  backgroundColor: d === current ? c.surface : 'transparent',
                }}
              >
                {d === 7 && locked ? (
                  <Icon name="lock" size={15} color={c.textMuted} />
                ) : (
                  <Txt variant="label" style={{ color: d === current ? c.primary : c.textMuted }}>
                    {d}
                  </Txt>
                )}
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

function WhyStrip({ reasons }: { reasons: string[] }) {
  const c = useColors();
  const strip = reasonsStrip(reasons, app.homeProgram.reasonsTwo, app.homeProgram.reasonsOne);
  if (!strip) return null;
  return (
    <View style={{ alignSelf: 'flex-start', maxWidth: '100%', paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.lg, backgroundColor: c.winSoft, flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
      <Icon name="heart" size={20} color={c.winIcon} />
      <Txt variant="callout" style={{ color: c.onWinSoft, flex: 1 }}>
        {strip}
      </Txt>
    </View>
  );
}

function ProgramHome({ now, onDevOpen }: { now: number; onDevOpen: (d: ProgramDay) => void }) {
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const day = d.current ?? 7;
  const st = dayStatus(day, d.program, now);
  const card = app.dayCards.find((x) => x.day === day)!;
  const started = (s.program.stepReached[day] ?? 0) > 0;
  const wait = st.kind === 'waiting' ? timeUntil(st.opensAt, now) : null;
  const lockedTap = useDevTap(() => onDevOpen(day));

  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt variant="caption" tone="soft">
            {formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}
          </Txt>
          <Txt variant="display" accessibilityRole="header">
            {fill(app.homeProgram.header, { 'current day': day })}
          </Txt>
        </View>
        <Ring done={d.daysDone} />
      </View>

      {day > 0 ? <DayStrip current={day} now={now} onDevOpen={onDevOpen} /> : null}
      <WhyStrip reasons={s.reasons} />

      <Animated.View entering={FadeIn.duration(320)} style={{ backgroundColor: c.surface, borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden', boxShadow: shadows.raised }}>
        <PressableScale scaleTo={0.99} onPress={() => router.push(`/day/${day}`)} accessibilityRole="button" accessibilityLabel={`${card.title}. ${card.line}`}>
          <Art name={DAY_ART[day]} />
          <View style={{ padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.xs }}>
            <Txt variant="title" style={{ fontSize: 26, lineHeight: 31 }}>
              {card.title}
            </Txt>
            <Txt variant="body" tone="soft">
              {card.line}
            </Txt>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <Icon name="clock" size={16} color={c.textMuted} />
              <Txt variant="caption" tone="muted">
                {fill(app.homeProgram.todayMeta, { steps: DAYS[day].length, minutes: dayMinutes(day) })}
              </Txt>
            </View>
          </View>
        </PressableScale>
        <View style={{ padding: spacing.lg, paddingTop: spacing.sm }}>
          {wait ? (
            <Pressable onPress={lockedTap} accessibilityRole="text" accessibilityLabel={fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })}>
              <View style={{ minHeight: 56, borderRadius: radius.md, backgroundColor: c.surfaceSunk, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs }}>
                <Icon name="clock" size={18} color={c.textSoft} />
                <Txt variant="button" tone="soft" style={{ fontVariant: ['tabular-nums'] }}>
                  {fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })}
                </Txt>
              </View>
            </Pressable>
          ) : (
            <Button title={started ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })} icon="play" onPress={() => router.push(`/lesson/${day}`)} />
          )}
        </View>
      </Animated.View>
    </>
  );
}

function AfterHome({ now }: { now: number }) {
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const checkedIn = s.checkIns.some((x) => x.date === localDateKey(now));
  const drink = parseClock(s.numbers?.drinkingTime);
  const minutesNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const evening = drink !== null && minutesNow >= drink - 120 && minutesNow < drink;
  const nextCheck = s.freeSince !== undefined ? [14, 30, 90].map((n) => s.freeSince! + (n - 7) * DAY).find((t) => t > now) : undefined;
  const P = after.progress;

  return (
    <>
      <Txt variant="caption" tone="soft">
        {formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}
      </Txt>
      <WhyStrip reasons={s.reasons} />
      {/* Hero: the canvas dawn (sky, sun, sea). The count sits on the calm sky; money and drinks on the sea. */}
      <Animated.View entering={FadeIn.duration(320)} style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: '#F3D9BE', boxShadow: shadows.raised }}>
        <View style={{ position: 'absolute', inset: 0 }}>
          <Art name="safe" style={{ height: '100%' }} />
        </View>
        <View style={{ padding: spacing.lg, paddingBottom: 96, gap: 0 }}>
          <Txt variant="label" style={{ color: '#5C3410' }}>
            {d.daysFree === 0 ? P.days.zero : fill(app.homeAfter.header, { 'day X': d.daysFree })}
          </Txt>
          <Txt style={{ fontFamily: 'BricolageGrotesque_600SemiBold', fontSize: 96, lineHeight: 100, letterSpacing: -3, color: '#0A3F3C', fontVariant: ['tabular-nums'] }}>{d.daysFree}</Txt>
          <Txt variant="bodyStrong" style={{ color: '#17302E', marginTop: -6 }}>
            {P.days.label}
          </Txt>
        </View>
        <View style={{ flexDirection: 'row', paddingHorizontal: spacing.sm, paddingBottom: spacing.sm }}>
          {[
            { v: fill(P.money.value, { 'money saved': d.savedText }), l: P.money.label },
            { v: fill(P.drinks.value, { 'drinks not taken': d.drinksNotTaken }), l: P.drinks.label },
          ].map((x, i) => (
            <View key={x.l} style={{ flex: 1, padding: spacing.md, marginLeft: i ? spacing.xs : 0, borderRadius: radius.md, backgroundColor: 'rgba(10,63,60,0.55)' }}>
              <Txt variant="bodyStrong" style={{ color: '#FFFCF7', fontSize: 18, fontVariant: ['tabular-nums'] }} numberOfLines={1}>
                {x.v}
              </Txt>
              <Txt variant="caption" style={{ color: '#DCEBE6' }}>
                {x.l}
              </Txt>
            </View>
          ))}
        </View>
      </Animated.View>

      <Card style={{ gap: spacing.sm, padding: spacing.lg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: checkedIn ? c.winSoft : c.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={checkedIn ? 'check' : 'message'} color={checkedIn ? c.winIcon : c.primary} />
          </View>
          <Txt variant="bodyStrong" style={{ flex: 1 }}>
            {checkedIn ? app.homeAfter.checkInDone : app.homeAfter.checkIn}
          </Txt>
        </View>
        {!checkedIn ? <Button title={app.homeAfter.checkInButton} onPress={() => router.push('/check-in')} /> : null}
      </Card>

      {evening ? (
        <Card tone="win" style={{ gap: spacing.sm, padding: spacing.lg }}>
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {app.homeAfter.evening}
          </Txt>
          <Button title={after.tools.rows.sos.action} icon="play" variant="secondary" onPress={() => router.push('/script?kind=trigger')} />
        </Card>
      ) : null}

      {d.nextWin ? (
        <PressableScale scaleTo={0.98} onPress={() => router.push('/timeline')} accessibilityRole="button" style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center', padding: spacing.lg, borderRadius: radius.lg, backgroundColor: c.primaryTint }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={TIMELINE_ICONS[d.nextWin.win.icon] ?? 'heart'} color={c.primary} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
              {fill(app.homeAfter.health, { N: d.nextWin.inDays })}
            </Txt>
            <Txt variant="caption" style={{ color: c.onPrimaryTint }} numberOfLines={2}>
              {d.nextWin.win.text}
            </Txt>
          </View>
          <Txt variant="label" tone="primary">
            {app.homeAfter.healthButton}
          </Txt>
        </PressableScale>
      ) : null}

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.winSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Txt variant="heading" style={{ color: c.onWinSoft }}>
            {env.coachName.charAt(0)}
          </Txt>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt variant="caption" tone="soft">
            {support.coach.card.title}
          </Txt>
          <Txt variant="bodyStrong">{env.coachName}</Txt>
          {nextCheck ? (
            <Txt variant="caption" tone="muted">
              {fill(support.coach.card.nextCheckIn, { date: formatDate(nextCheck, { day: 'numeric', month: 'long' }) })}
            </Txt>
          ) : null}
        </View>
        <Pressable onPress={() => router.push('/coach')} accessibilityRole="button" accessibilityLabel={support.coach.card.button} hitSlop={8} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="message" color={c.onPrimary} />
        </Pressable>
      </Card>
      <Txt variant="caption" tone="muted" style={{ paddingHorizontal: spacing.xs }}>
        {support.coach.card.smallPrint}
      </Txt>
    </>
  );
}

export function Home() {
  const c = useColors();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const now = useNow();
  const afterMode = useApp((s) => s.program.completedAt[7] !== undefined);
  const [toast, showToast] = useToast();
  const devOpen = (d: ProgramDay) => {
    devActions.openDay(d);
    showToast(fill(dev.opened, { N: d }));
  };

  // Milestone screens open the first time the app is opened after the milestone.
  useFocusEffect(
    useCallback(() => {
      const s = getState();
      const d = derive(s, Date.now());
      if (!d.afterMode) return;
      const due = pendingMilestones(d.bestStreak, s.milestonesSeen);
      if (due.length) router.push(`/milestone?day=${due[0]}`);
    }, []),
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.sm, paddingBottom: 120, gap: spacing.lg }}>
        <Image
          source={scheme === 'dark' ? require('@/assets/images/logo-dark.png') : require('@/assets/images/logo.png')}
          style={{ width: 98, height: 24 }}
          contentFit="contain"
          accessibilityLabel="LastSip"
        />
        {afterMode ? <AfterHome now={now} /> : <ProgramHome now={now} onDevOpen={devOpen} />}
      </ScrollView>
      <SosButton />
      {toast}
    </View>
  );
}
