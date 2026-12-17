import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Bullets } from '@/components/copy-text';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { support } from '@/content';
import { pending } from '@/content/app-strings';
import { useEffect } from 'react';
import { fill } from '@/logic/copy';
import { call } from '@/services/calls';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors } from '@/theme';

/**
 * The crisis card ("You're not alone"). Calm colours and large text, not the red
 * emergency header. It never sends a message by itself: every call needs a tap.
 */
export default function Crisis() {
  const K = support.crisis;
  const c = useColors();
  const insets = useSafeAreaInsets();
  const region = currentRegion();
  const contact = useApp((s) => s.contact);
  useEffect(() => actions.openCrisisCard(), []);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top, paddingHorizontal: spacing.sm, alignItems: 'flex-end' }}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={pending.a11y.close} hitSlop={8} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" color={c.text} size={26} strokeWidth={2} />
        </Pressable>
      </View>
      <Screen
        contentStyle={{ paddingTop: 0 }}
        footer={
          <>
            {region.helpline ? <Button title={fill(K.call, { 'local crisis line': region.helpline })} icon="phone" onPress={() => void call(region.helpline!)} style={{ minHeight: 64 }} /> : null}
            {contact ? (
              <Button title={fill(K.callContact, { 'contact name': contact.name })} variant="secondary" icon="phone" onPress={() => void call(contact.phone)} />
            ) : null}
            <Button title={fill(K.callEmergency, { 'local emergency number': region.emergency })} variant="secondary" icon="phone" onPress={() => void call(region.emergency)} />
          </>
        }
      >
        <Icon name="heart" color={c.winIcon} size={40} />
        <Txt variant="title" accessibilityRole="header">
          {K.title}
        </Txt>
        {K.body.map((l) => (
          <Txt key={l} variant="bodyLarge">
            {l}
          </Txt>
        ))}
        <Txt variant="heading">{K.waitTitle}</Txt>
        <Bullets items={K.wait} variant="bodyLarge" />
        <Txt variant="caption" tone="muted">
          {K.footer}
        </Txt>
      </Screen>
    </View>
  );
}
