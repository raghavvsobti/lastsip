import { View } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { generated } from '@/content';
import { pending } from '@/content/app-strings';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { spacing } from '@/theme';

/** Badges screen (opens from Profile): 7 program and 6 milestone badges. */
export default function Badges() {
  const now = useNow();
  const d = useApp((s) => derive(s, now));
  const b = generated.badgesScreen;
  return (
    <Screen topBar={<TopBar />}>
      <Title>{b.title}</Title>
      {(['program', 'milestone'] as const).map((group) => (
        <View key={group} style={{ gap: spacing.sm }}>
          <Txt variant="heading" accessibilityRole="header">
            {group === 'program' ? b.program : b.milestone}
          </Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
            {generated.badges
              .filter((x) => x.group === group)
              .map((x) => {
                const earned = d.earned.has(x.id);
                const lockedLabel =
                  group === 'milestone' && d.afterMode ? fill(b.locked, { N: Math.max(1, x.day - d.daysFree) }) : pending.a11y.badgeLocked;
                return (
                  <View
                    key={x.id}
                    accessible
                    accessibilityLabel={`${x.name}. ${earned ? x.message : lockedLabel}`}
                    style={{ width: '29%', minWidth: 96, alignItems: 'center', gap: spacing.xxs }}
                  >
                    <BadgeArt earned={earned} size={72} />
                    <Txt variant="label" style={{ textAlign: 'center' }}>
                      {x.name}
                    </Txt>
                    {!earned && group === 'milestone' && d.afterMode ? (
                      <Txt variant="caption" tone="muted">
                        {lockedLabel}
                      </Txt>
                    ) : null}
                  </View>
                );
              })}
          </View>
        </View>
      ))}
    </Screen>
  );
}
