import { Redirect } from 'expo-router';

import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { after } from '@/content';
import { courseFinished } from '@/logic/course';
import { ToolsContent } from '@/screens/tools-content';
import { useApp } from '@/store';
import { spacing } from '@/theme';

export default function ToolsTab() {
  const open = useApp((s) => courseFinished(s.program));
  // Before Day 7 the tab is hidden: a deep link goes to Home.
  if (!open) return <Redirect href="/" />;
  return (
    <Screen contentStyle={{ paddingBottom: spacing.xxl }}>
      <Txt variant="display" accessibilityRole="header" style={{ marginBottom: spacing.xs }}>
        {after.tools.title}
      </Txt>
      <ToolsContent />
    </Screen>
  );
}
