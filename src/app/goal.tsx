import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { Goal } from '@/screens/lesson/day-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Add or change the savings goal (Progress tab). */
export default function EditGoal() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <Goal day={4} step={DAYS[4][1]} onNext={back} onExit={back} />
    </Screen>
  );
}
