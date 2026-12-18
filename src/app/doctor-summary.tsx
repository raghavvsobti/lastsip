import { router } from 'expo-router';
import { useState } from 'react';
import { Share, View } from 'react-native';

import { Button } from '@/components/button';
import { Bullets } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { day0 } from '@/content';
import { dateStart } from '@/logic/day7';
import { doctorSummaryLines } from '@/screens/safety/summary';
import { useApp } from '@/store';
import { spacing } from '@/theme';

const formatDate = (d: string) => new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(dateStart(d)));

/** Doctor summary: one page for a GP, built on the device. "Save as PDF" uses the system share sheet. */
export default function DoctorSummary() {
  const S = day0.doctorSummary;
  const s = useApp((x) => x);
  const [full, setFull] = useState(false);
  const lines = doctorSummaryLines(s, formatDate);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const text = [S.title, S.intro, ...lines.map((l) => `- ${l}`), S.askIntro, ...S.ask.map((l) => `- ${l}`)].join('\n');
  return (
    <Screen
      topBar={full ? undefined : <TopBar />}
      footer={
        <>
          {full ? null : <Button title={S.buttons.full} variant="secondary" onPress={() => setFull(true)} />}
          <Button title={S.buttons.pdf} icon="share" variant="secondary" onPress={() => void Share.share({ message: text }).catch(() => undefined)} />
          <Button title={S.buttons.close} onPress={full ? () => setFull(false) : close} />
        </>
      }
    >
      <Title>{S.title}</Title>
      <View style={{ gap: spacing.sm }}>
        <Txt variant={full ? 'title' : 'bodyLarge'}>{S.intro}</Txt>
        <Bullets items={lines} variant="bodyLarge" />
        <Txt variant={full ? 'heading' : 'bodyStrong'}>{S.askIntro}</Txt>
        <Bullets items={S.ask} variant="bodyLarge" />
      </View>
      {full ? null : (
        <Txt variant="caption" tone="soft">
          {S.note}
        </Txt>
      )}
    </Screen>
  );
}
