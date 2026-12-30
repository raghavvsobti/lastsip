import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { CoachUnavailable } from '@/components/coach-unavailable';
import { Field, Reply } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { support } from '@/content';
import { env } from '@/config/env';
import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { coachService } from '@/services/coach';
import { spacing, useColors, useTypography } from '@/theme';

/** After a chat or call: 1 to 5 stars. */
export default function RateChat() {
  return env.playBuild ? <CoachUnavailable /> : <RateChatStub />;
}

function RateChatStub() {
  const { radius } = useTypography();
  const R = support.coach.rate;
  const c = useColors();
  const [stars, setStars] = useState(0);
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{R.title}</Title>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: spacing.xxs, justifyContent: 'center' }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable
            key={n}
            disabled={sent}
            onPress={() => setStars(n)}
            accessibilityRole="radio"
            accessibilityState={{ checked: stars === n, disabled: sent }}
            accessibilityLabel={fill(pending.a11y.rating, { N: n })}
            style={{ flex: 1, maxWidth: 64, height: 56, borderRadius: radius.md, backgroundColor: n <= stars ? c.winSoft : c.surface, alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="star" size={28} color={n <= stars ? c.winIcon : c.textMuted} strokeWidth={1.5} />
          </Pressable>
        ))}
      </View>
      <Field editable={!sent} multiline placeholder={R.placeholder} value={text} onChangeText={setText} maxLength={500} />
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
