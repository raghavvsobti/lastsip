import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Field } from '@/components/controls';
import { Icon } from '@/components/icon';
import { TopBar } from '@/components/screen';
import { Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { env } from '@/config/env';
import { support } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { coachService, dueCoachMessages } from '@/services/coach';
import { useApp } from '@/store';
import { radius, spacing, useColors } from '@/theme';

/** Coach chat. Messages stay on the device until a coach backend is connected (see services/coach.ts). */
export default function CoachChat() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const C = support.coach.chat;
  const messages = useApp((s) => s.coach.messages);
  const [text, setText] = useState('');
  const now = useNow(60_000);
  const all = [...dueCoachMessages(now), ...messages].sort((a, b) => a.at - b.at);
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar label={fill(C.header, { 'coach name': env.coachName })} right={
            <Pressable
              onPress={() => router.push('/coach/book')}
              accessibilityRole="button"
              accessibilityLabel={support.coach.book.entryLabel}
              hitSlop={8}
              style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}
            >
              <Icon name="calendar" color={c.primary} />
            </Pressable>
          } />
        <View style={{ marginHorizontal: spacing.lg, padding: spacing.sm, borderRadius: radius.md, backgroundColor: c.sosSoft }}>
          <Txt variant="caption" style={{ color: c.onSosSoft }}>
            {fill(C.banner, { 'local emergency number': currentRegion().emergency })}
          </Txt>
        </View>
        <Txt variant="caption" tone="muted" style={{ textAlign: 'center', marginTop: spacing.xs }}>
          {C.replyTime}
        </Txt>
      </View>
      <FlatList
        data={all}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.sm }}
        renderItem={({ item }) => (
          <View
            style={{
              alignSelf: item.from === 'me' ? 'flex-end' : 'flex-start',
              maxWidth: '85%',
              padding: spacing.sm,
              paddingHorizontal: spacing.md,
              borderRadius: radius.lg,
              backgroundColor: item.from === 'me' ? c.primary : c.surface,
            }}
          >
            <Txt variant="callout" style={{ color: item.from === 'me' ? c.onPrimary : c.text }} selectable>
              {item.text}
            </Txt>
          </View>
        )}
      />
      <View style={{ flexDirection: 'row', gap: spacing.sm, padding: spacing.md, paddingBottom: Math.max(insets.bottom, spacing.md), alignItems: 'flex-end' }}>
        <View style={{ flex: 1 }}>
          <Field placeholder={C.placeholder} value={text} onChangeText={setText} multiline style={{ minHeight: 52 }} />
        </View>
        <Button
          title={support.coach.rate.button}
          disabled={!text.trim()}
          onPress={() => {
            const t = text.trim();
            setText('');
            void coachService.send(t);
          }}
        />
      </View>
      <View style={{ paddingHorizontal: spacing.md, paddingBottom: insets.bottom }}>
        <Button title={support.coach.rate.title} variant="ghost" onPress={() => router.push('/coach/rate')} />
      </View>
    </View>
  );
}
