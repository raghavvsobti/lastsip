import { router } from 'expo-router';
import { Share } from 'react-native';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { env } from '@/config/env';
import { day0 } from '@/content';

/** "How to help someone who drinks" (from 0.2n option 3). */
export default function HelpSomeone() {
  const h = day0.helpSomeone;
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        <>
          <Button title={h.buttons.helplines} variant="secondary" onPress={() => router.push('/clinics')} />
          <Button title={h.buttons.share} icon="share" onPress={() => void Share.share({ message: env.shareUrl || 'LastSip' }).catch(() => undefined)} />
        </>
      }
    >
      <Title>{h.title}</Title>
      <Paragraphs lines={h.steps} variant="body" numbered />
      <Paragraphs lines={[h.warning]} variant="body" />
    </Screen>
  );
}
