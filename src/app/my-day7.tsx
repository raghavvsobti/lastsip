import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { PickDay7 } from '@/screens/lesson/personal-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Profile "My Day 7" and Home "Move your Day 7?": change the date from 0.6d. */
export default function MyDay7() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <PickDay7 day={0} step={DAYS[0][0]} onNext={back} onExit={back} standalone />
    </Screen>
  );
}
