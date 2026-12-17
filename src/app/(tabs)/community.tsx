import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Reply } from '@/components/controls';
import { Group } from '@/components/group';
import { Icon } from '@/components/icon';
import { Row } from '@/components/row';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { app, support } from '@/content';
import { setState, useApp } from '@/store';
import { spacing, useColors, useTypography } from '@/theme';

type Section = 'stories' | 'buddy' | 'groups';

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

      {section === 'stories' ? (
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

      {section === 'groups' ? (
        <Group>
          <Row icon="message" label={C.groups.join} line={support.whatsapp.body[0]} onPress={() => router.push('/groups/join')} />
          <Row icon="shield" label={C.groups.rules} onPress={() => router.push('/groups/rules')} />
        </Group>
      ) : null}
    </Screen>
  );
}
