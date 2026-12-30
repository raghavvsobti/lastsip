import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { support } from '@/content';

export function CoachUnavailable() {
  const C = support.playCoach;
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{C.title}</Title>
      <Txt>{C.notice}</Txt>
      <Button title={C.urgent} onPress={() => router.push('/unwell')} />
    </Screen>
  );
}
