import { router } from 'expo-router';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Row } from '@/components/row';
import { Title } from '@/components/text';
import { after, days } from '@/content';
import { useApp } from '@/store';
import { spacing, useColors } from '@/theme';

export default function ToolsTab() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const T = after.tools.rows;
  const noLine = useApp((s) => s.noLine ?? days.day5.sayNo.lines[0]);
  const plan = useApp((s) => s.eveningPlan ?? after.eveningPlan.options[0]);
  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.sm }}>
      <Title style={{ marginBottom: spacing.xs }}>{after.tools.title}</Title>
      <Row icon="sos" label={T.sos.label} line={T.sos.line} action={T.sos.action} onPress={() => router.push('/sos')} />
      <Row icon="wind" label={T.breathing.label} line={T.breathing.line} action={T.breathing.action} onPress={() => router.push('/breathing')} />
      <Row icon="message" label={T.noLine.label} line={noLine} action={T.noLine.action} onPress={() => router.push('/no-line')} />
      <Row icon="moon" label={T.evening.label} line={plan} action={T.evening.action} onPress={() => router.push('/evening-plan')} />
      <Row icon="mic" label={T.record.label} line={T.record.line} action={T.record.action} onPress={() => router.push('/record')} />
      <Row icon="bed" label={T.sleep.label} line={T.sleep.line} action={T.sleep.action} onPress={() => router.push('/sleep')} />
      <Row icon="glass" label={T.drink.label} line={T.drink.line} action={T.drink.action} onPress={() => router.push('/slip')} />
      <Row icon="alert" danger label={T.unwell.label} line={T.unwell.line} action={T.unwell.action} onPress={() => router.push('/unwell')} />
    </ScrollView>
  );
}
