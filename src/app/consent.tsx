import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { Button } from '@/components/button';
import { Bullets } from '@/components/copy-text';
import { Tick } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { day0 } from '@/content';
import { actions } from '@/store/actions';
import { useColors } from '@/theme';

/** 0.0b Your data stays private. */
export default function Consent() {
  const [agreed, setAgreed] = useState(false);
  const c = useColors();
  const { dataConsent: d } = day0;
  return (
    <Screen
      topBar={<TopBar onLeave={() => router.replace('/age')} />}
      footer={
        <>
          <Tick label={d.tick} checked={agreed} onChange={setAgreed} />
          <Button
            title={d.button}
            disabled={!agreed}
            onPress={() => {
              actions.consent();
              router.replace('/');
            }}
          />
        </>
      }
    >
      <Title>{d.title}</Title>
      <Txt variant="bodyLarge">{d.intro}</Txt>
      <Bullets items={d.bullets} variant="bodyLarge" />
      <Pressable
        accessibilityRole="link"
        disabled={!env.privacyUrl}
        onPress={() => void WebBrowser.openBrowserAsync(env.privacyUrl)}
        hitSlop={8}
      >
        <Txt variant="bodyStrong" style={{ color: c.primary, textDecorationLine: 'underline' }}>
          {d.link}
        </Txt>
      </Pressable>
    </Screen>
  );
}
