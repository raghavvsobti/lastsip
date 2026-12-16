import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { days } from '@/content';

/** 7.0a Day 7 closed: users sent to 0.4b without a doctor's plan yet. */
export function Day7Closed() {
  const d = days.day7.closed;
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
      <Paragraphs lines={d.body} />
    </Screen>
  );
}
