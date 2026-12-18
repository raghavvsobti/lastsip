import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { HealthNumbers } from '@/screens/lesson/personal-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Profile "My health numbers": the 0.6e screen, with the saved numbers filled in. */
export default function MyHealthNumbers() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <HealthNumbers day={0} step={DAYS[0][0]} onNext={back} onExit={back} />
    </Screen>
  );
}
