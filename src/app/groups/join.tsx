import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Bullets } from '@/components/copy-text';
import { Card } from '@/components/card';
import { Choice, Tick } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { support } from '@/content';
import { spacing } from '@/theme';

/**
 * Join a group. The WhatsApp invite link (EXPO_PUBLIC_WHATSAPP_INVITE_URL) opens
 * only after the consent tick. Nothing about the user is sent anywhere.
 */
export default function JoinGroup() {
  const W = support.whatsapp;
  const [agreed, setAgreed] = useState(false);
  const [type, setType] = useState(0);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        <>
          <Tick label={W.tick} checked={agreed} onChange={setAgreed} />
          <Button title={W.buttons.join} disabled={!agreed || !env.whatsappInviteUrl} onPress={() => void WebBrowser.openBrowserAsync(env.whatsappInviteUrl)} />
          <Button title={W.buttons.inApp} variant="secondary" onPress={() => router.replace('/groups/rules')} />
          <Button title={W.buttons.notNow} variant="ghost" onPress={back} />
        </>
      }
    >
      <Title>{W.title}</Title>
      {W.body.map((p) => (
        <Txt key={p} variant="bodyLarge">
          {p}
        </Txt>
      ))}
      <Card tone="win" style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{W.knowIntro}</Txt>
        <Bullets items={W.know} />
      </Card>
      <Txt variant="callout">{W.private}</Txt>
      <Txt variant="label">{W.choose}</Txt>
      <Txt variant="caption" tone="soft">
        {W.groupType}
      </Txt>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.xs }}>
        {W.groupTypes.map((t, i) => (
          <Choice key={t} label={t} selected={type === i} onPress={() => setType(i)} />
        ))}
      </View>
    </Screen>
  );
}
