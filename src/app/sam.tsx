import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { later } from '@/content';
import { pending } from '@/content/app-strings';
import { stripPauses, stripSources } from '@/logic/copy';
import { spacing } from '@/theme';

/**
 * S.6 Sam's slip. The video file is not recorded yet, so the scenes are read as a transcript
 * (pending.video.notConfigured). The end button depends on the entry point: the slip flow
 * opens Slip 4b, Day 30 opens Thought check with its first chip selected.
 */
export default function Sam() {
  const { from } = useLocalSearchParams<{ from?: string }>();
  const S = later.sam;
  const day30 = from === 'day30';
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen
      topBar={<TopBar mode="close" onLeave={close} />}
      footer={
        day30 ? (
          <Button title={S.day30Button} onPress={() => router.replace('/ongoing/thought-check?item=first')} />
        ) : (
          <Button title={S.slipButton} onPress={() => router.replace('/slip?step=plan')} />
        )
      }
    >
      <Title>{S.title}</Title>
      <Txt variant="callout" tone="soft">{S.timeLabel}</Txt>
      <Txt variant="title">{S.hook}</Txt>
      <Txt variant="callout" tone="soft">{pending.video.notConfigured}</Txt>
      <Txt variant="label" tone="primary">{pending.video.transcript}</Txt>
      <View style={{ gap: spacing.sm }}>
        {S.scenes
          // Scene 10 plays after a slip; the Day 30 variant is in the dev notes and is not shown here.
          .map((sc) => (
            <Card key={sc.scene} style={{ gap: spacing.xs }}>
              <Txt variant="bodyStrong">{sc.onScreen}</Txt>
              <Txt variant="body">{stripSources(stripPauses(sc.voice))}</Txt>
            </Card>
          ))}
      </View>
    </Screen>
  );
}
