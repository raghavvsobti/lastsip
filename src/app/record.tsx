import { router } from 'expo-router';

import { ScriptRecorder } from '@/components/recorder';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { days } from '@/content';

export default function RecordScreen() {
  return (
    <Screen topBar={<TopBar />}>
      <Title>{days.day6.record.title}</Title>
      <ScriptRecorder onFinished={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
    </Screen>
  );
}
