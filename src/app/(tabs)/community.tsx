import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Reply } from '@/components/controls';
import { Row } from '@/components/row';
import { Title, Txt } from '@/components/text';
import { app, support } from '@/content';
import { setState, useApp } from '@/store';
import { radius, spacing, useColors } from '@/theme';

type Section = 'stories' | 'buddy' | 'groups';

/**
 * Community. Stories, buddy matching and in-app groups need a backend that v1
 * does not have, so they show their approved empty and waiting states.
 */
export default function CommunityTab() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const C = app.community;
  const [section, setSection] = useState<Section>('stories');
  const buddy = useApp((s) => s.buddy.status);
  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.md }}>
      <Title>{C.title}</Title>
      <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: c.surfaceSunk, borderRadius: radius.md, padding: 4 }}>
        {(Object.keys(C.sections) as Section[]).map((k) => (
          <Pressable
            key={k}
            onPress={() => setSection(k)}
            accessibilityRole="tab"
            accessibilityState={{ selected: section === k }}
            style={{ flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, backgroundColor: section === k ? c.surface : 'transparent' }}
          >
            <Txt variant="label" style={{ color: section === k ? c.primary : c.textSoft }}>
              {C.sections[k]}
            </Txt>
          </Pressable>
        ))}
      </View>

      {section === 'stories' ? (
        <>
          <Txt variant="heading">{C.stories.heading}</Txt>
          <Txt variant="callout" tone="soft">
            {C.stories.line}
          </Txt>
          <Card tone="sunk">
            <Txt variant="body">{C.stories.empty}</Txt>
          </Card>
        </>
      ) : null}

      {section === 'buddy' ? (
        <Card style={{ gap: spacing.sm }}>
          <Txt variant="heading">{C.buddy.title}</Txt>
          <Txt variant="body">{C.buddy.body}</Txt>
          {buddy === 'searching' ? (
            <Reply text={C.buddy.searching} />
          ) : (
            <Button title={C.buddy.button} onPress={() => setState({ buddy: { status: 'searching' } })} />
          )}
        </Card>
      ) : null}

      {section === 'groups' ? (
        <>
          <Row icon="message" label={C.groups.join} line={support.whatsapp.body[0]} onPress={() => router.push('/groups/join')} />
          <Row icon="shield" label={C.groups.rules} onPress={() => router.push('/groups/rules')} />
        </>
      ) : null}
    </ScrollView>
  );
}
