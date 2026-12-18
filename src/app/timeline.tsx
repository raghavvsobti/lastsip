import { View, useWindowDimensions } from 'react-native';

import { SourceLinks } from '@/components/copy-text';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { healthArt, ThemeArt } from '@/components/theme-art';
import { after } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { groupWins, winState } from '@/logic/timeline';
import { useApp } from '@/store';
import { derive, programState } from '@/store/derived';
import { shadows, spacing, useColors, useTypography } from '@/theme';

/** Body healing timeline: wins grouped by time, earliest first, with countdowns. */
export default function Timeline() {
  const { radius } = useTypography();
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const now = useNow();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const t = after.timeline;
  return (
    <Screen topBar={<TopBar />}>
      <Title>{t.title}</Title>
      <Txt variant="bodyLarge">{t.intro}</Txt>
      <Txt variant="caption" tone="muted">
        {t.smallPrint}
      </Txt>
      {groupWins(after.healthWins).map((g) => (
        <View key={g.when} style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center', marginTop: spacing.xs }}>
            <Txt variant="heading" tone="primary" accessibilityRole="header" style={{ flexShrink: 1 }}>{g.when}</Txt>
            <View style={{ flex: 1, height: 1, backgroundColor: c.border }} />
          </View>
          {g.wins.map((w) => {
            const st = winState(w, d.bestStreak, d.daysFree);
            const art = healthArt[w.icon];
            const text = w.days === 270 ? fill(w.text, { 'money saved': d.savedText }) : w.text;
            return (
              <View
                key={w.id}
                style={{
                  flexDirection: width / fontScale < 330 ? 'column' : 'row',
                  gap: spacing.md,
                  padding: spacing.md,
                  borderRadius: radius.lg,
                  backgroundColor: c.surface,
                  borderWidth: 1,
                  borderColor: st.reached ? c.primaryTint : c.border,
                  boxShadow: st.reached ? shadows.card : undefined,
                }}
              >
                {art ? (
                  <ThemeArt name={art} style={{ width: 72, height: 72, borderRadius: radius.md }} />
                ) : (
                  <View style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: st.reached ? c.primary : c.surfaceSunk }}>
                    <Icon name={TIMELINE_ICONS[w.icon] ?? 'heart'} color={st.reached ? c.onPrimary : c.textMuted} />
                  </View>
                )}
                <View style={{ flexShrink: 1, gap: spacing.xxs }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                    {st.reached ? <Icon name="check" size={16} color={c.primary} strokeWidth={2.5} /> : null}
                    <Txt variant="label" style={{ flexShrink: 1 }} tone={st.reached ? 'primary' : 'muted'}>
                      {st.reached ? t.reached : fill(t.coming, { N: st.inDays })}
                    </Txt>
                  </View>
                  <Txt variant="body" style={{ color: st.reached ? c.text : c.textSoft }}>
                    {text}
                  </Txt>
                  {w.days === 1 && programState(s).route === 'withdrawal' ? <Txt variant="callout">{t.doctorDay1Line}</Txt> : null}
                  <SourceLinks tags={w.tags} />
                </View>
              </View>
            );
          })}
        </View>
      ))}
    </Screen>
  );
}
