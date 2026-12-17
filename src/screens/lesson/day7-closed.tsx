import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { days } from '@/content';
import { useApp } from '@/store';
import { programState } from '@/store/derived';

/** 7.0a Day 7 closed: users sent to 0.4b without a doctor's plan yet. */
export function Day7Closed() {
  const d = days.day7.closed;
  const { routeKind, pregnancy } = useApp(programState);
  const body = pregnancy === 'pregnant_stop_now' ? [d.bodyPregnantStopNow] : routeKind === 'other' ? [d.bodyOther] : d.body;
  return (
    <Screen
      topBar={<TopBar mode="close" />}
      footer={
        <>
          <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
          <Button title={d.buttons.seen} onPress={() => router.push('/doctor')} />
        </>
      }
    >
      <Title>{d.title}</Title>
      <Paragraphs lines={body} />
    </Screen>
  );
}
