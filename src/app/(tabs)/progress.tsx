import { Redirect, router } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Contours } from '@/components/contours';
import { ProgressBar } from '@/components/controls';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { after, app, exercises, generated, later } from '@/content';
import { useNow } from '@/hooks/use-now';
import { Art } from '@/illustrations';
import { fill } from '@/logic/copy';
import { courseFinished } from '@/logic/course';
import { programDayNumber } from '@/logic/exercises';
import { goalState } from '@/logic/money';
import { goodThingsWeek, progressBigNumber, showsGoodThingsBlock } from '@/logic/progress-e';
import { inSlipWindow } from '@/logic/slip';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { shadows, spacing, useColors, useTypography } from '@/theme';

export default function ProgressTab() {
  const open = useApp((x) => courseFinished(x.program));
  // Before Day 7 the tab is hidden: a deep link goes to Home.
  if (!open) return <Redirect href="/" />;
  return <ProgressContent />;
}

function ProgressContent() {
  const { radius } = useTypography();
  const c = useColors();
  const now = useNow();
  const { width, fontScale } = useWindowDimensions();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const p = after.progress;
  const goal = goalState(s.goal, d.saved);
  const dpw = s.numbers?.drinksPerWeek ?? 0;
  const E = later.progressE;
  const big = progressBigNumber({ daysFree: d.daysFree, totalFreeDays: d.totalFreeDays, inSlipWindow: inSlipWindow(s.slipLastAt, now) });
  const day7 = s.program.completedAt[7];
  const programDay = day7 !== undefined ? programDayNumber(day7, now) : undefined;
  const week = goodThingsWeek(s.goodThingsDaily, now);

  const nextWinLine = d.nextWin
    ? fill(p.healing.line, { N: d.nextWin.inDays, 'next win title': fill(d.nextWin.win.text, { 'money saved': d.savedText }) })
    : undefined;

  return (
    <Screen contentStyle={{ paddingBottom: spacing.xxl }}>
      <Txt variant="display" accessibilityRole="header">
        {p.title}
      </Txt>

      <View style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.hero }}>
        <View accessible style={{ padding: spacing.lg, paddingBottom: 64, gap: spacing.xxs }}>
          <Contours />
          <Txt variant="bigNumber" numberOfLines={1} adjustsFontSizeToFit tone="onHero" style={{ fontSize: 64, lineHeight: 72, letterSpacing: -2 }}>
            {big.value}
          </Txt>
          <Txt variant="heading" tone="onHero">{big.slip ? E.slipLabel : p.days.label}</Txt>
          {big.slip ? (
            <Txt variant="callout" tone="onHero">{d.daysFree === 0 ? E.slipRunZero : fill(E.slipRun, { 'day X': d.daysFree })}</Txt>
          ) : (
            <>
              {d.daysFree === 0 ? <Txt variant="callout" tone="onHero">{p.days.zero}</Txt> : null}
              {d.hasSlipped ? <Txt variant="callout" tone="onHero">{fill(p.days.total, { 'total free days': d.totalFreeDays })}</Txt> : null}
            </>
          )}
          {s.identityLine ? <Txt variant="callout" tone="onHero">{fill(E.identity, { 'identity line': s.identityLine })}</Txt> : null}
        </View>
        <View style={{ padding: spacing.md, gap: spacing.md, backgroundColor: c.surface }}>
          <View style={{ flexDirection: Math.min(width, 640) / fontScale < 370 ? 'column' : 'row', gap: spacing.md }}>
            <View accessible style={{ flexGrow: 1, flexShrink: 1, gap: spacing.xxs }}>
              <Txt variant="heading" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
                {fill(p.money.value, { 'money saved': d.savedText })}
              </Txt>
              <Txt variant="callout" tone="soft">{p.money.label}</Txt>
            </View>
            <View style={{ backgroundColor: c.border, minWidth: 1, minHeight: 1 }} />
            <View accessible style={{ flexGrow: 1, flexShrink: 1, gap: spacing.xxs }}>
              <Txt variant="heading" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
                {fill(p.drinks.value, { 'drinks not taken': d.drinksNotTaken })}
              </Txt>
              <Txt variant="callout" tone="soft">{p.drinks.label}</Txt>
            </View>
          </View>
          <Txt variant="caption" tone="soft">
            {fill(p.drinks.helper, { 'drinks per week': dpw })}
          </Txt>
        </View>
      </View>

      <Card tone="win" style={{ gap: spacing.sm, padding: spacing.lg }}>
        {goal.kind === 'progress' || goal.kind === 'reached' ? (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {goal.kind === 'progress' ? fill(p.goal.withPrice, { goal: s.goal?.text, percent: goal.percent }) : fill(p.goal.reached, { goal: s.goal?.text })}
            </Txt>
            <ProgressBar value={goal.kind === 'progress' ? goal.percent / 100 : 1} label={s.goal?.text} height={12} />
            {goal.kind === 'reached' ? <Button size="md" title={p.goal.reachedButton} variant="secondary" onPress={() => router.push('/goal')} /> : null}
          </>
        ) : (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {goal.kind === 'noPrice' ? fill(p.goal.noPrice, { goal: s.goal?.text }) : p.goal.none}
            </Txt>
            <Button size="md" title={goal.kind === 'noPrice' ? p.goal.noPriceButton : p.goal.noneButton} variant="secondary" onPress={() => router.push('/goal')} />
          </>
        )}
        {s.gains?.top ? (
          <Txt variant="callout" style={{ color: c.onWinSoft }}>
            {fill(exercises.beliefTest.progressLine, { 'top gain': s.gains.top })}
          </Txt>
        ) : null}
        {s.proudest.length ? (
          <Txt variant="callout" style={{ color: c.onWinSoft }}>
            {fill(exercises.lookBack.progressLine, { 'proudest change': s.proudest[s.proudest.length - 1].text })}
          </Txt>
        ) : null}
      </Card>

      <PressableScale
        scaleTo={0.99}
        onPress={() => router.push('/timeline')}
        accessibilityRole="button"
        accessibilityLabel={[p.healing.title, nextWinLine, p.healing.button].filter(Boolean).join('. ')}
        style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.surface, boxShadow: shadows.raised }}
      >
        <Art name="today" />
        <View style={{ padding: spacing.lg, gap: spacing.sm }}>
          <Txt variant="heading">{p.healing.title}</Txt>
          {d.nextWin ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
              <Icon name={TIMELINE_ICONS[d.nextWin.win.icon] ?? 'heart'} color={c.primary} />
              <Txt variant="callout" tone="soft" style={{ flex: 1 }}>
                {nextWinLine}
              </Txt>
            </View>
          ) : null}
          <Txt variant="label" tone="primary">
            {p.healing.button}
          </Txt>
        </View>
      </PressableScale>

      {showsGoodThingsBlock(s.goodThingsDaily, programDay) ? (
        <Card style={{ gap: spacing.sm, padding: spacing.lg }}>
          <Txt variant="heading">{E.goodThingsTitle}</Txt>
          {week.length ? (
            week.map((g) => (
              <Txt key={g.at} variant="callout">
                {`${new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(g.at)}: ${g.text}`}
              </Txt>
            ))
          ) : (
            <Txt variant="callout" tone="soft">{E.goodThingsEmpty}</Txt>
          )}
        </Card>
      ) : null}

      <PressableScale
        scaleTo={0.99}
        onPress={() => router.push('/badges')}
        accessibilityRole="button"
        style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: c.surface, boxShadow: shadows.card }}
      >
        <BadgeArt earned={d.earned.size > 0} size={48} />
        <View style={{ flex: 1 }}>
          <Txt variant="bodyStrong">{generated.badgesScreen.title}</Txt>
          <Txt variant="caption" tone="soft">
            {fill(app.profile.rows.badges.line, { earned: d.earned.size })}
          </Txt>
        </View>
        <Icon name="chevronRight" color={c.textMuted} />
      </PressableScale>
    </Screen>
  );
}
