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
import { pending } from '@/content/app-strings';
import { support } from '@/content';
import { spacing } from '@/theme';

// Match the approved groupTypes order. Never send a private group choice to the general invite.
const invites = [
  env.whatsappInviteUrl,
  process.env.EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL?.trim(),
  process.env.EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL?.trim(),
];

/**
 * Join a group. The WhatsApp invite link (EXPO_PUBLIC_WHATSAPP_INVITE_URL) opens
 * only after the consent tick. Nothing about the user is sent anywhere.
 */
export default function JoinGroup() {
  const W = support.whatsapp;
  const [agreed, setAgreed] = useState(false);
  const [type, setType] = useState(() => invites.findIndex(Boolean));
  const invite = invites[type];
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const [failed, setFailed] = useState(false);
  const [opening, setOpening] = useState(false);
  const join = async () => {
    if (!agreed || opening || !invite) return;
    setOpening(true);
    try {
      await WebBrowser.openBrowserAsync(invite);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setOpening(false);
    }
  };
  return (
    <Screen topBar={<TopBar />}>
      <Title>{W.title}</Title>
      {W.body.map((p) => (
        <Txt key={p} variant="bodyLarge">
          {p}
        </Txt>
      ))}
      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{W.knowIntro}</Txt>
        <Bullets items={W.know} />
      </Card>
      <Txt variant="callout">{W.private}</Txt>
      {invite ? (
        <>
          <Txt variant="heading" accessibilityRole="header">{W.choose}</Txt>
          <View accessibilityRole="radiogroup" accessibilityLabel={W.groupType} style={{ gap: spacing.xs }}>
            {W.groupTypes.map((t, i) => invites[i] ? (
              <Choice key={t} label={t} selected={type === i} onPress={() => {
                if (i !== type) {
                  setType(i);
                  setAgreed(false);
                  setFailed(false);
                }
              }} />
            ) : null)}
          </View>
          <Card>
            <Tick label={W.tick} checked={agreed} onChange={setAgreed} />
            <Button title={failed ? pending.video.retry : W.buttons.join} disabled={!agreed} loading={opening} onPress={() => void join()} />
          </Card>
        </>
      ) : null}
      <Button title={W.buttons.inApp} variant="secondary" onPress={() => router.replace('/groups/rules')} />
      <Button title={W.buttons.notNow} variant="ghost" onPress={back} />
    </Screen>
  );
}
