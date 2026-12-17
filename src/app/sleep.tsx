import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { Cards } from '@/screens/lesson/day-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Sleep help: the 6.3 cards. */
export default function SleepHelp() {
  const step = DAYS[6].find((s) => s.ref === 'sleep')!;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <Cards day={6} step={step} onNext={back} onExit={back} />
    </Screen>
  );
}
