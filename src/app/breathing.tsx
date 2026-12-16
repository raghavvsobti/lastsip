import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { BreathingTool } from '@/screens/lesson/day-steps';

export default function BreathingScreen() {
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <BreathingTool onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
    </Screen>
  );
}
