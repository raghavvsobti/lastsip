import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ProgressBar } from '@/components/controls';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Txt } from '@/components/text';
import { after, app, generated } from '@/content';
import { useNow } from '@/hooks/use-now';
import { Art } from '@/illustrations';
import { fill } from '@/logic/copy';
import { goalState } from '@/logic/money';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { radius, shadows, spacing, useColors } from '@/theme';

export default function ProgressTab() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const now = useNow();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const p = after.progress;
  const goal = goalState(s.goal, d.saved);
  const dpw = s.numbers?.drinksPerWeek ?? 0;

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: spacing.xxl, gap: spacing.md }}>
      <Txt variant="display" accessibilityRole="header">
        {p.title}
      </Txt>

      {/* Days free: the one big figure on this screen. */}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md, paddingVertical: spacing.sm }}>
        <Txt style={{ fontFamily: 'BricolageGrotesque_600SemiBold', fontSize: 104, lineHeight: 104, letterSpacing: -4, color: c.primary, fontVariant: ['tabular-nums'] }}>{d.daysFree}</Txt>
        <View style={{ flex: 1, paddingBottom: 14, gap: 2 }}>
          <Txt variant="bodyStrong">{p.days.label}</Txt>
          {d.daysFree === 0 ? (
            <Txt variant="caption" tone="soft">
              {p.days.zero}
            </Txt>
          ) : null}
          {d.hasSlipped ? (
            <Txt variant="caption" tone="soft">
              {fill(p.days.total, { 'total free days': d.totalFreeDays })}
            </Txt>
          ) : null}
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {[
          { v: fill(p.money.value, { 'money saved': d.savedText }), l: p.money.label, icon: 'star' as const },
          { v: fill(p.drinks.value, { 'drinks not taken': d.drinksNotTaken }), l: p.drinks.label, icon: 'glass' as const },
        ].map((x) => (
          <Card key={x.l} style={{ flex: 1, gap: spacing.xs, padding: spacing.md }}>
            <Icon name={x.icon} size={20} color={c.winIcon} />
            <Txt variant="heading" style={{ fontVariant: ['tabular-nums'] }} numberOfLines={2}>
              {x.v}
            </Txt>
            <Txt variant="caption" tone="soft">
              {x.l}
            </Txt>
          </Card>
        ))}
      </View>
      <Txt variant="caption" tone="muted" style={{ paddingHorizontal: spacing.xs }}>
        {fill(p.drinks.helper, { 'drinks per week': dpw })}
      </Txt>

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
      </Card>

      <PressableScale
        scaleTo={0.99}
        onPress={() => router.push('/timeline')}
        accessibilityRole="button"
        accessibilityLabel={p.healing.title}
        style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.surface, boxShadow: shadows.raised }}
      >
        <Art name="today" />
        <View style={{ padding: spacing.lg, gap: spacing.sm }}>
          <Txt variant="heading">{p.healing.title}</Txt>
          {d.nextWin ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
              <Icon name={TIMELINE_ICONS[d.nextWin.win.icon] ?? 'heart'} color={c.primary} />
              <Txt variant="callout" tone="soft" style={{ flex: 1 }}>
                {fill(p.healing.line, { N: d.nextWin.inDays, 'next win title': d.nextWin.win.text })}
              </Txt>
            </View>
          ) : null}
          <Txt variant="label" tone="primary">
            {p.healing.button}
          </Txt>
        </View>
      </PressableScale>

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
    </ScrollView>
  );
}
