import { View } from 'react-native';

import { SourceLinks } from '@/components/copy-text';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { groupWins, winState } from '@/logic/timeline';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { radius, shadows, spacing, useColors } from '@/theme';

/** Body healing timeline: wins grouped by time, newest group first, with countdowns. */
export default function Timeline() {
  const c = useColors();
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
          <Txt variant="label" tone="soft" accessibilityRole="header">
            {g.when}
          </Txt>
          {g.wins.map((w) => {
            const st = winState(w, d.bestStreak, d.daysFree);
            const text = w.days === 270 ? fill(w.text, { 'money saved': d.savedText }) : w.text;
            return (
              <View
                key={w.id}
                accessible
                accessibilityLabel={`${g.when}. ${st.reached ? t.reached : fill(t.coming, { N: st.inDays })}. ${text}`}
                style={{
                  flexDirection: 'row',
                  gap: spacing.md,
                  padding: spacing.md,
                  borderRadius: radius.lg,
                  backgroundColor: c.surface,
                  opacity: st.reached ? 1 : 0.7,
                  boxShadow: st.reached ? shadows.card : undefined,
                }}
              >
                <View style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: st.reached ? c.primaryTint : c.surfaceSunk }}>
                  <Icon name={TIMELINE_ICONS[w.icon] ?? 'heart'} color={st.reached ? c.primary : c.textMuted} />
                </View>
                <View style={{ flex: 1, gap: spacing.xxs }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                    {st.reached ? <Icon name="check" size={16} color={c.primary} strokeWidth={2.5} /> : null}
                    <Txt variant="caption" tone={st.reached ? 'primary' : 'muted'}>
                      {st.reached ? t.reached : fill(t.coming, { N: st.inDays })}
                    </Txt>
                  </View>
                  <Txt variant="body" style={{ color: st.reached ? c.text : c.textSoft }}>
                    {text}
                  </Txt>
                  {w.days === 1 && s.route === 'doctor' ? <Txt variant="callout">{t.doctorDay1Line}</Txt> : null}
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
