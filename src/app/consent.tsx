import { Redirect, router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Tick } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { day0 } from '@/content';
import { actions } from '@/store/actions';
import { hasPassedAgeCheck, resetAgeCheck } from '@/store/age-gate';
import { useAuth } from '@/services/auth';
import { firstScreen } from '@/logic/auth';
import { useApp } from '@/store';
import { spacing, useColors } from '@/theme';

const privacyIcons = ['shield', 'lock', 'message', 'user'] as const;

/** 0.0b Your data stays private. */
export default function Consent() {
  const [agreed, setAgreed] = useState(false);
  const [linkFailed, setLinkFailed] = useState(false);
  const c = useColors();
  const { dataConsent: d } = day0;
  const { authed } = useAuth();
  const consented = useApp((st) => st.consentAt !== undefined);
  // Order: age check, sign-in, consent.
  const step = firstScreen({ consented, authed, agePassed: hasPassedAgeCheck() });
  if (step === 'age') return <Redirect href="/age" />;
  if (step === 'auth') return <Redirect href="/auth" />;

  async function openPolicy() {
    try {
      await WebBrowser.openBrowserAsync(env.privacyUrl);
    } catch {
      // Some Android devices have a default browser but no Custom Tabs provider.
      await Linking.openURL(env.privacyUrl).catch(() => setLinkFailed(true));
    }
  }

  return (
    <Screen
      topBar={<TopBar onLeave={() => {
        resetAgeCheck();
        router.replace('/age');
      }} />}
      footer={
        <Button
          title={d.button}
          disabled={!agreed}
          onPress={() => {
            actions.consent();
            router.replace('/');
          }}
        />
      }
    >
      <Title>{d.title}</Title>
      <Txt variant="bodyLarge" tone="soft">{d.intro}</Txt>
      <Card style={{ gap: spacing.md }}>
        {d.bullets.map((item, index) => (
          <View key={item} style={{ flexDirection: 'row', gap: spacing.sm }}>
            <View style={{ paddingTop: 2 }}>
              <Icon name={privacyIcons[index]} color={c.primary} size={21} />
            </View>
            <Txt style={{ flex: 1 }}>{item}</Txt>
          </View>
        ))}
        {/^https?:\/\//i.test(env.privacyUrl) ? (
          <Pressable
            accessibilityRole="link"
            onPress={openPolicy}
            style={({ pressed }) => ({
              minHeight: 48,
              borderTopColor: c.border,
              borderTopWidth: 1,
              paddingTop: spacing.sm,
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.xs,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Txt variant="bodyStrong" tone="primary" style={{ flex: 1 }}>
              {linkFailed ? env.privacyUrl : d.link}
            </Txt>
            <Icon name="chevronRight" color={c.primary} size={20} />
          </Pressable>
        ) : null}
      </Card>
      <Tick label={d.tick} checked={agreed} onChange={setAgreed} />
    </Screen>
  );
}
