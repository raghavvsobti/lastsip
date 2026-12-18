import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { WaitTimer } from '@/screens/exercises/day0-1';

/** The 10-minute wait (Day 1 task card and Home). */
export default function WaitTimerScreen() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar mode="close" onLeave={back} />}>
      <WaitTimer onDone={back} />
    </Screen>
  );
}
