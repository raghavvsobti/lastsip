import * as Sharing from 'expo-sharing';
import { useRef, useState, type ComponentRef } from 'react';
import { Share, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { days } from '@/content';
import { radius, spacing } from '@/theme';

import { BadgeArt } from './badge-art';
import { Button } from './button';
import { Tick } from './controls';
import { Txt } from './text';

/**
 * Share card. Carries no app name unless the user ticks "Add the LastSip name
 * to this card", which starts unticked every time the card is shown.
 * The privacy line always sits above the share button.
 */
export function ShareCard({ text, badge }: { text: string; badge?: string }) {
  const [withName, setWithName] = useState(false);
  const ref = useRef<ComponentRef<typeof View>>(null);

  const share = async () => {
    try {
      const uri = await captureRef(ref, { format: 'png', quality: 1, result: 'tmpfile' });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: days.SHARE_BUTTON });
        return;
      }
    } catch {
      // Fall back to plain text below.
    }
    await Share.share({ message: withName ? `${text} (LastSip)` : text });
  };

  return (
    <View style={{ gap: spacing.sm }}>
      <View
        ref={ref}
        collapsable={false}
        style={{ backgroundColor: '#0A3F3C', borderRadius: radius.xl, borderCurve: 'continuous', padding: spacing.lg, alignItems: 'center', gap: spacing.sm }}
      >
        <BadgeArt earned size={72} />
        {badge ? (
          <Txt variant="label" style={{ color: '#F7C99A', textAlign: 'center' }}>
            {badge}
          </Txt>
        ) : null}
        <Txt variant="heading" style={{ color: '#FFFCF7', textAlign: 'center' }}>
          {text}
        </Txt>
        {withName ? (
          <Txt variant="label" style={{ color: '#F0A35E' }}>
            LastSip
          </Txt>
        ) : null}
      </View>
      <Tick label={days.SHARE_NAME_TICK} checked={withName} onChange={setWithName} />
      <Txt variant="caption" tone="soft">
        {days.PRIVACY_LINE}
      </Txt>
      <Button title={days.SHARE_BUTTON} icon="share" variant="secondary" onPress={() => void share()} />
    </View>
  );
}
