import { router } from 'expo-router';

import { Group } from '@/components/group';
import { Row } from '@/components/row';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { after, later } from '@/content';
import { monthlyInTools } from '@/logic/monthly';
import { useApp } from '@/store';

/** Tools: "Monthly cards". Every card that has shown stays here after its 7 days on Home. */
export default function MonthlyCards() {
  const shown = useApp((s) => s.monthlyShown ?? {});
  const ids = monthlyInTools(shown);
  return (
    <Screen topBar={<TopBar />}>
      <Title>{later.toolsE.monthlyRow.label}</Title>
      <Group>
        {later.monthlyCards
          .filter((c) => ids.includes(c.id))
          .map((c) => (
            <Row key={c.id} icon="calendar" label={c.title} action={after.tools.rows.sleep.action} onPress={() => router.push(`/monthly/${c.id}`)} />
          ))}
      </Group>
    </Screen>
  );
}
