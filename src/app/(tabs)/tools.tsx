import { router } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';

import { Group } from '@/components/group';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Row } from '@/components/row';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { after, days, exercises, later, personal } from '@/content';
import { useNow } from '@/hooks/use-now';
import { myPlanFromEvening, unlockedOngoing } from '@/logic/exercises';
import { ONGOING_COPY, ONGOING_ICONS } from '@/screens/ongoing';
import { toolCardsSeen } from '@/logic/tool-cards';
import { useApp } from '@/store';
import { shadows, spacing, useColors, useTypography } from '@/theme';

export default function ToolsTab() {
  const { radius } = useTypography();
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stacked = Math.min(width, 640) / fontScale < 380;
  const T = after.tools.rows;
  const noLine = useApp((s) => s.noLine ?? days.day5.sayNo.lines[0]);
  const plan = useApp((s) => myPlanFromEvening(s.evening) ?? s.eveningPlan ?? after.eveningPlan.options[0]);
  const shopping = useApp((s) => s.homePlaces?.shoppingList ?? []);
  const seen = useApp((s) => toolCardsSeen(s));
  const signed = useApp((s) => s.promise?.signedAt !== undefined);
  const now = useNow(60_000);
  const afterDay7 = useApp((s) => s.program.completedAt[7] !== undefined);
  const monthlyShown = useApp((s) => Object.keys(s.monthlyShown ?? {}).length > 0);
  const open = useApp((s) => unlockedOngoing({ day7DoneAt: s.program.completedAt[7], now, slipsAt: s.slips.map((x) => x.at), sleepResetStarted: s.sleepReset !== undefined }));
  return (
    <Screen contentStyle={{ paddingBottom: spacing.xxl }}>
      <Txt variant="display" accessibilityRole="header" style={{ marginBottom: spacing.xs }}>
        {after.tools.title}
      </Txt>
      {/* The two tools for a craving right now, as large tiles. */}
      <View style={{ flexDirection: stacked ? 'column' : 'row', gap: spacing.sm }}>
        {[
          { ...T.sos, icon: 'sos' as const, go: '/sos' as const, bg: c.sos, fg: c.onSos },
          { ...T.breathing, icon: 'wind' as const, go: '/breathing' as const, bg: c.hero, fg: c.onHero },
        ].map((t) => (
          <PressableScale
            key={t.label}
            onPress={() => router.push(t.go)}
            accessibilityRole="button"
            accessibilityLabel={`${t.label}. ${t.line}. ${t.action}`}
            style={{ flex: stacked ? undefined : 1, minHeight: 168, gap: spacing.md, padding: spacing.md, borderRadius: radius.xl, backgroundColor: t.bg, justifyContent: 'space-between', boxShadow: shadows.raised }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
              <Icon name={t.icon} color={t.fg} size={28} strokeWidth={2} />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xxs }}>
                <Txt variant="label" style={{ color: t.fg }}>{t.action}</Txt>
                <Icon name="play" color={t.fg} size={16} strokeWidth={2} />
              </View>
            </View>
            <View style={{ gap: 4 }}>
              <Txt variant="heading" style={{ color: t.fg }}>
                {t.label}
              </Txt>
              <Txt variant="callout" style={{ color: t.fg }}>
                {t.line}
              </Txt>
            </View>
          </PressableScale>
        ))}
      </View>
      <Group>
        <Row icon="glass" label={T.drink.label} line={T.drink.line} action={T.drink.action} onPress={() => router.push('/slip')} />
        <Row icon="alert" danger label={T.unwell.label} line={T.unwell.line} action={T.unwell.action} onPress={() => router.push('/unwell')} />
      </Group>
      <Group>
        <Row icon="message" label={T.noLine.label} line={noLine} action={T.noLine.action} onPress={() => router.push('/no-line')} />
        {seen.myLines ? <Row icon="message" label={T.myLines.label} line={T.myLines.line} action={T.myLines.action} onPress={() => router.push('/my-lines')} /> : null}
        <Row icon="moon" label={T.evening.label} line={plan} action={T.evening.action} onPress={() => router.push('/evening-plan')} />
        {signed ? <Row icon="award" label={personal.promiseExtras.tools.label} line={personal.promiseExtras.tools.line} action={personal.promiseExtras.tools.action} onPress={() => router.push('/my-promise')} /> : null}
        <Row icon="mic" label={T.record.label} line={T.record.line} action={T.record.action} onPress={() => router.push('/record')} />
        <Row icon="bed" label={T.sleep.label} line={T.sleep.line} action={T.sleep.action} onPress={() => router.push('/sleep')} />
        {afterDay7 ? <Row icon="bed" label={later.monthlyCards.find((c) => c.id === 'm7')!.title} action={T.sleep.action} onPress={() => router.push('/monthly/m7')} /> : null}
        <Row icon="glass" label={later.toolsE.afRow.label} line={later.toolsE.afRow.line} action={later.toolsE.afRow.action} onPress={() => router.push('/af-drinks')} />
        {monthlyShown ? <Row icon="calendar" label={later.toolsE.monthlyRow.label} line={later.toolsE.monthlyRow.line} action={later.toolsE.monthlyRow.action} onPress={() => router.push('/monthly')} /> : null}
        {seen.firstWeeks ? <Row icon="leaf" label={T.firstWeeks.label} line={T.firstWeeks.line} action={T.firstWeeks.action} onPress={() => router.push('/first-weeks')} /> : null}
        {seen.medicine ? <Row icon="shield" label={T.medicine.label} line={T.medicine.line} action={T.medicine.action} onPress={() => router.push('/medicine')} /> : null}
        {shopping.length ? <Row icon="leaf" label={exercises.home.shoppingList} line={shopping.join(', ')} action={T.sleep.action} onPress={() => router.push('/shopping-list')} /> : null}
      </Group>
      {open.length ? (
        <Group title={exercises.ongoingCommon.toolsTitle}>
          {open.map((id) => {
            const e = ONGOING_COPY[id];
            return <Row key={id} icon={ONGOING_ICONS[id]} label={e.name} action={T.sleep.action} onPress={() => router.push(`/ongoing/${id}`)} />;
          })}
        </Group>
      ) : null}
    </Screen>
  );
}
