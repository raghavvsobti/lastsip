import { View, useWindowDimensions } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { app, generated } from '@/content';
import { pending } from '@/content/app-strings';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

const programArt = ['start', 'guide', 'heart', 'savings', 'flower', 'moon', 'award'] as const;
const milestoneArt = ['flower', 'wave', 'guide', 'award', 'moon', 'start'] as const;

/** Badges screen (opens from Profile): 7 program and 6 milestone badges. */
export default function Badges() {
  const { radius } = useTypography();
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const available = width / fontScale;
  const tileWidth = available < 280 ? '100%' : available < 400 ? '48%' : '31%';
  const now = useNow();
  const d = useApp((s) => derive(s, now));
  const b = generated.badgesScreen;
  return (
    <Screen topBar={<TopBar />}>
      <Title>{b.title}</Title>
      <View style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong" tone="primary">{fill(app.profile.rows.badges.line, { earned: d.earned.size })}</Txt>
        <View style={{ flexDirection: 'row', gap: spacing.xxs }}>
          {generated.badges.map((badge, i) => (
            <View key={badge.id} style={{ flex: 1, height: 8, borderRadius: radius.full, backgroundColor: i < d.earned.size ? c.primary : c.border }} />
          ))}
        </View>
      </View>
      {(['program', 'milestone'] as const).map((group) => (
        <View key={group} style={{ gap: spacing.sm }}>
          <Txt variant="heading" accessibilityRole="header">
            {group === 'program' ? b.program : b.milestone}
          </Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: '3%', rowGap: spacing.sm }}>
            {generated.badges
              .filter((x) => x.group === group)
              .map((x, index) => {
                const earned = d.earned.has(x.id);
                const lockedLabel =
                  group === 'milestone' && d.afterMode ? fill(b.locked, { N: Math.max(1, x.day - (x.total ? d.totalFreeDays : d.daysFree)) }) : pending.a11y.badgeLocked;
                return (
                  <View
                    key={x.id}
                    accessible
                    accessibilityLabel={`${x.name}. ${earned ? x.message : lockedLabel}`}
                    style={{ width: tileWidth, alignItems: 'center', gap: spacing.xs,
                      paddingHorizontal: spacing.xs, paddingVertical: spacing.md,
                      borderRadius: radius.lg, backgroundColor: earned ? c.winSoft : c.surface }}
                  >
                    <BadgeArt earned={earned} artwork={(group === 'program' ? programArt : milestoneArt)[index % (group === 'program' ? programArt.length : milestoneArt.length)]} size={64} />
                    <Txt variant="label" style={{ textAlign: 'center' }}>
                      {x.name}
                    </Txt>
                    {!earned && group === 'milestone' && d.afterMode ? (
                      <Txt variant="caption" tone="muted" style={{ textAlign: 'center' }}>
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
