import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips, Reply } from '@/components/controls';
import { Group } from '@/components/group';
import { Icon } from '@/components/icon';
import { Row } from '@/components/row';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { app, later, support } from '@/content';
import { pending } from '@/content/app-strings';
import { STORIES } from '@/content/stories';
import { useNow } from '@/hooks/use-now';
import { groupsOpen } from '@/logic/community-signup';
import { communityLive, filterStories, readerStage, type Stage, type Story } from '@/logic/community';
import { fill } from '@/logic/copy';
import { daysFree } from '@/logic/streak';
import { setState, useApp } from '@/store';
import { spacing, useColors, useTypography } from '@/theme';

type Section = 'stories' | 'buddy' | 'groups';

const FILTER_STAGES: (Stage | 'me')[] = ['me', 'week1', 'month1', 'month6', 'year', 'never'];

/** The stories list, shown only once Community is live (16 real stories, 3 in each stage). */
function StoriesList() {
  const E = later.communityE.stories;
  const now = useNow();
  const free = useApp((s) => daysFree({ freeSince: s.freeSince }, now));
  const helped = useApp((s) => s.storiesHelped ?? []);
  const reported = useApp((s) => s.storiesReported ?? []);
  const [filter, setFilter] = useState<Stage | 'me'>('me');
  const reader = readerStage(free, false);
  const { list, empty } = filterStories(STORIES, filter, reader);
  const STAGE_INDEX: Record<Stage, number> = { week1: 0, month1: 1, month6: 2, year: 3, never: 4 };
  const stageLabel = (st: Story) => E.stageLabels[STAGE_INDEX[st.stage]].replace('[N]', String(st.years ?? 1));
  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="heading" accessibilityRole="header">{app.community.stories.heading}</Txt>
      <Txt variant="callout" tone="soft">{app.community.stories.line}</Txt>
      <Chips options={E.filters} selected={[E.filters[FILTER_STAGES.indexOf(filter)]]} onToggle={(o) => setFilter(FILTER_STAGES[E.filters.indexOf(o)] ?? 'me')} />
      {empty ? <Txt variant="bodyStrong" tone="primary">{E.emptyStage}</Txt> : null}
      {list.map((st) => (
        <Card key={st.id} style={{ gap: spacing.sm }}>
          <Txt variant="caption" tone="soft">{fill(E.meta, { 'first name or initial': st.name, 'stage label': stageLabel(st) })}</Txt>
          <Txt variant="body">{st.text}</Txt>
          <Button
            size="md"
            variant="secondary"
            disabled={helped.includes(st.id)}
            title={fill(E.helped, { count: st.helped + (helped.includes(st.id) ? 1 : 0) })}
            onPress={() => setState((s) => ({ storiesHelped: [...(s.storiesHelped ?? []), st.id] }))}
          />
          {reported.includes(st.id) ? (
            <Reply text={E.reportReply} />
          ) : (
            <Button size="md" variant="ghost" title={E.report} onPress={() => setState((s) => ({ storiesReported: [...(s.storiesReported ?? []), st.id] }))} />
          )}
        </Card>
      ))}
    </View>
  );
}

/**
 * Community. Stories, buddy matching and in-app groups need a backend that v1
 * does not have, so they show their approved empty and waiting states.
 */
export default function CommunityTab() {
  const { radius } = useTypography();
  const c = useColors();
  const C = app.community;
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / fontScale < 340;
  const [section, setSection] = useState<Section>('stories');
  const buddy = useApp((s) => s.buddy.status);
  const requested = useApp((s) => (s.communityRequests ?? []).length > 0);
  const groupsUnlocked = useApp((s) => groupsOpen(s.program.completedAt));
  const live = communityLive(STORIES);
  return (
    <Screen>
      <Txt variant="display" accessibilityRole="header">{C.title}</Txt>
      <View accessibilityRole="tablist" style={{ flexDirection: stacked ? 'column' : 'row', backgroundColor: c.surfaceSunk, borderRadius: radius.lg, padding: spacing.xxs }}>
        {(Object.keys(C.sections) as Section[]).map((k) => (
          <Pressable
            key={k}
            onPress={() => setSection(k)}
            accessibilityRole="tab"
            accessibilityState={{ selected: section === k }}
            style={{ flex: stacked ? undefined : 1, minHeight: 48, paddingVertical: spacing.xs, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md, backgroundColor: section === k ? c.primary : 'transparent' }}
          >
            <Txt variant="label" style={{ color: section === k ? c.onPrimary : c.textSoft }}>
              {C.sections[k]}
            </Txt>
          </Pressable>
        ))}
      </View>

      {section === 'stories' && live ? <StoriesList /> : null}
      {section === 'stories' && !live ? (
        <Card style={{ alignItems: 'center', padding: spacing.lg, gap: spacing.sm }}>
          <View style={{ width: 100, height: 84, alignItems: 'flex-end' }}>
            <View style={{ backgroundColor: c.primaryTint, padding: spacing.md, borderRadius: radius.full }}>
              <Icon name="message" size={36} color={c.primary} />
            </View>
            <View style={{ position: 'absolute', bottom: 0, left: 0, backgroundColor: c.hero, padding: spacing.md, borderRadius: radius.full, borderWidth: 3, borderColor: c.surface }}>
              <Icon name="heart" color={c.onHero} />
            </View>
          </View>
          <Txt variant="heading" accessibilityRole="header" style={{ textAlign: 'center' }}>{C.stories.heading}</Txt>
          <Txt variant="callout" tone="soft" style={{ textAlign: 'center' }}>{C.stories.line}</Txt>
          <View style={{ height: 1, width: '100%', backgroundColor: c.border, marginVertical: spacing.xs }} />
          <Txt variant="bodyStrong" tone="primary" style={{ textAlign: 'center' }}>{C.stories.empty}</Txt>
        </Card>
      ) : null}

      {section === 'buddy' ? (
        <Card style={{ gap: spacing.sm }}>
          <Icon name="user" size={32} color={c.primary} />
          <Txt variant="heading" accessibilityRole="header">{C.buddy.title}</Txt>
          <Txt variant="body">{C.buddy.body}</Txt>
          {buddy === 'searching' ? (
            <Reply text={C.buddy.searching} />
          ) : (
            <Button title={C.buddy.button} onPress={() => setState({ buddy: { status: 'searching' } })} />
          )}
        </Card>
      ) : null}

      {section === 'groups' && !groupsUnlocked ? (
        <Card style={{ gap: spacing.sm }}>
          <Txt variant="body">{pending.community.locked}</Txt>
        </Card>
      ) : null}
      {section === 'groups' && groupsUnlocked ? (
        <Group>
          <Row icon="message" label={pending.community.title} line={requested ? pending.community.saved : support.whatsapp.body[0]} onPress={() => router.push('/groups/join')} />
          <Row icon="shield" label={C.groups.rules} onPress={() => router.push('/groups/rules')} />
        </Group>
      ) : null}
    </Screen>
  );
}
