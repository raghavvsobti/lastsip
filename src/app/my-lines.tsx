import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { WhyAskCards } from '@/screens/lesson/v3-steps';

/** Tools: My lines. The same cards as the Day 2 to 6 lesson step. */
export default function ToolsCards() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar onLeave={back} />}>
      <WhyAskCards onDone={back} />
    </Screen>
  );
}
