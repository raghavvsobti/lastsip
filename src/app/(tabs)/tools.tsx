import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Group } from '@/components/group';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Row } from '@/components/row';
import { Txt } from '@/components/text';
import { after, days } from '@/content';
import { useApp } from '@/store';
import { radius, shadows, spacing, useColors } from '@/theme';

export default function ToolsTab() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const T = after.tools.rows;
  const noLine = useApp((s) => s.noLine ?? days.day5.sayNo.lines[0]);
  const plan = useApp((s) => s.eveningPlan ?? after.eveningPlan.options[0]);
  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: spacing.xxl, gap: spacing.md }}>
      <Txt variant="display" accessibilityRole="header" style={{ marginBottom: spacing.xs }}>
        {after.tools.title}
      </Txt>
      {/* The two tools for a craving right now, as large tiles. */}
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {[
          { label: T.sos.label, line: T.sos.line, icon: 'sos' as const, go: '/sos' as const, bg: c.sos, fg: c.onSos },
          { label: T.breathing.label, line: T.breathing.line, icon: 'wind' as const, go: '/breathing' as const, bg: c.hero, fg: c.onHero },
        ].map((t) => (
          <PressableScale
            key={t.label}
            onPress={() => router.push(t.go)}
            accessibilityRole="button"
            accessibilityLabel={`${t.label}. ${t.line}`}
            style={{ flex: 1, minHeight: 168, padding: spacing.md, borderRadius: radius.xl, backgroundColor: t.bg, justifyContent: 'space-between', boxShadow: shadows.raised }}
          >
            <Icon name={t.icon} color={t.fg} size={28} strokeWidth={2} />
            <View style={{ gap: 4 }}>
              <Txt variant="heading" style={{ color: t.fg }}>
                {t.label}
              </Txt>
              <Txt variant="caption" style={{ color: t.fg, opacity: 0.85 }}>
                {t.line}
              </Txt>
            </View>
          </PressableScale>
        ))}
      </View>
      <Group>
        <Row icon="message" label={T.noLine.label} line={noLine} action={T.noLine.action} onPress={() => router.push('/no-line')} />
        <Row icon="moon" label={T.evening.label} line={plan} action={T.evening.action} onPress={() => router.push('/evening-plan')} />
        <Row icon="mic" label={T.record.label} line={T.record.line} action={T.record.action} onPress={() => router.push('/record')} />
        <Row icon="bed" label={T.sleep.label} line={T.sleep.line} action={T.sleep.action} onPress={() => router.push('/sleep')} />
      </Group>
      <Group>
        <Row icon="glass" label={T.drink.label} line={T.drink.line} action={T.drink.action} onPress={() => router.push('/slip')} />
        <Row icon="alert" danger label={T.unwell.label} line={T.unwell.line} action={T.unwell.action} onPress={() => router.push('/unwell')} />
      </Group>
    </ScrollView>
  );
}
