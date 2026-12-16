import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ProgressBar } from '@/components/controls';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { goalState } from '@/logic/money';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { spacing, useColors } from '@/theme';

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
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.md }}>
      <Title>{p.title}</Title>

      <Card>
        <Txt variant="display" style={{ color: c.primary, fontVariant: ['tabular-nums'] }}>
          {d.daysFree}
        </Txt>
        <Txt variant="callout" tone="soft">
          {p.days.label}
        </Txt>
        {d.daysFree === 0 ? <Txt variant="bodyStrong">{p.days.zero}</Txt> : null}
        {d.hasSlipped ? <Txt variant="callout">{fill(p.days.total, { 'total free days': d.totalFreeDays })}</Txt> : null}
      </Card>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Card style={{ flex: 1 }}>
          <Txt variant="heading" style={{ fontVariant: ['tabular-nums'] }}>
            {fill(p.money.value, { 'money saved': d.savedText })}
          </Txt>
          <Txt variant="callout" tone="soft">
            {p.money.label}
          </Txt>
        </Card>
        <Card style={{ flex: 1 }}>
          <Txt variant="heading" style={{ fontVariant: ['tabular-nums'] }}>
            {fill(p.drinks.value, { 'drinks not taken': d.drinksNotTaken })}
          </Txt>
          <Txt variant="callout" tone="soft">
            {p.drinks.label}
          </Txt>
        </Card>
      </View>
      <Txt variant="caption" tone="soft">
        {fill(p.drinks.helper, { 'drinks per week': dpw })}
      </Txt>

      <Card tone="win" style={{ gap: spacing.sm }}>
        {goal.kind === 'progress' ? (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {fill(p.goal.withPrice, { goal: s.goal?.text, percent: goal.percent })}
            </Txt>
            <ProgressBar value={goal.percent / 100} label={s.goal?.text} />
          </>
        ) : goal.kind === 'noPrice' ? (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {fill(p.goal.noPrice, { goal: s.goal?.text })}
            </Txt>
            <Button title={p.goal.noPriceButton} variant="secondary" onPress={() => router.push('/goal')} />
          </>
        ) : goal.kind === 'reached' ? (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {fill(p.goal.reached, { goal: s.goal?.text })}
            </Txt>
            <ProgressBar value={1} label={s.goal?.text} />
            <Button title={p.goal.reachedButton} variant="secondary" onPress={() => router.push('/goal')} />
          </>
        ) : (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {p.goal.none}
            </Txt>
            <Button title={p.goal.noneButton} variant="secondary" onPress={() => router.push('/goal')} />
          </>
        )}
      </Card>

      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="heading" style={{ color: c.onPrimaryTint }}>
          {p.healing.title}
        </Txt>
        {d.nextWin ? (
          <Txt variant="callout" style={{ color: c.onPrimaryTint }}>
            {fill(p.healing.line, { N: d.nextWin.inDays, 'next win title': d.nextWin.win.text })}
          </Txt>
        ) : null}
        <Button title={p.healing.button} variant="secondary" onPress={() => router.push('/timeline')} />
      </Card>
    </ScrollView>
  );
}
