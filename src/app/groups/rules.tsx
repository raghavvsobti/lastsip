import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { Paragraphs } from '@/components/copy-text';
import { Title, Txt } from '@/components/text';
import { app, support } from '@/content';

/** Pinned group rules (in-app group chat has no backend in v1). */
export default function GroupRules() {
  const R = support.whatsapp.rules;
  return (
    <Screen topBar={<TopBar />}>
      <Title>{app.community.groups.rules}</Title>
      <Txt variant="bodyLarge">{R.intro}</Txt>
      <Card>
        <Paragraphs lines={R.items} numbered />
      </Card>
    </Screen>
  );
}
