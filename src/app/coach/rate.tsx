import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Field, Reply } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { support } from '@/content';
import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { coachService } from '@/services/coach';
import { spacing, useColors } from '@/theme';

/** After a chat or call: 1 to 5 stars. */
export default function RateChat() {
  const R = support.coach.rate;
  const c = useColors();
  const [stars, setStars] = useState(0);
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{R.title}</Title>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: spacing.sm }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable
            key={n}
            onPress={() => setStars(n)}
            accessibilityRole="radio"
            accessibilityState={{ selected: stars === n }}
            accessibilityLabel={fill(pending.a11y.rating, { N: n })}
            style={{ width: 52, height: 52, alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="star" size={36} color={n <= stars ? c.win : c.textMuted} strokeWidth={1.5} />
          </Pressable>
        ))}
      </View>
      <Field multiline placeholder={R.placeholder} value={text} onChangeText={setText} maxLength={500} />
      {sent ? (
        <Reply tone="win" text={R.reply} />
      ) : (
        <Button
          title={R.button}
          disabled={!stars}
          onPress={() => {
            void coachService.rate(stars, text.trim() || undefined);
            setSent(true);
          }}
        />
      )}
    </Screen>
  );
}
