import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Chips } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { exercises } from '@/content';
import { afLast, showsAfCard } from '@/logic/af-drinks';
import { getState, useApp } from '@/store';
import { exercise } from '@/store/actions';

/** Tools: "My shopping list" from Day 4 (4.3d). */
export default function ShoppingList() {
  const H = exercises.home;
  const list = useApp((s) => s.homePlaces?.shoppingList ?? []);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen topBar={<TopBar />} footer={<Button title={exercises.supportCircle.message.buttons.done} onPress={back} />}>
      <Title>{H.shoppingList}</Title>
      <Txt variant="bodyLarge">{H.instead.body}</Txt>
      <Chips
        options={afLast(H.instead.chips)}
        selected={list}
        onToggle={(o) =>
          exercise.patch((s) => {
            const home = s.homePlaces ?? { places: [], todayPlace: '', newRoute: '', shoppingList: [] };
            const has = home.shoppingList.includes(o);
            if (!has && showsAfCard([o], getState().afDrinksSeen)) router.push('/af-drinks');
            return { homePlaces: { ...home, shoppingList: has ? home.shoppingList.filter((x) => x !== o) : [...home.shoppingList, o] } };
          })
        }
      />
      <Txt variant="caption" tone="soft">
        {`${H.instead.chips[1]}: ${H.instead.helperAf}`}
      </Txt>
    </Screen>
  );
}
