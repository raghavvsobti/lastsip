import * as Sharing from 'expo-sharing';
import { useRef, useState, type ComponentRef } from 'react';
import { Share, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { days } from '@/content';
import { spacing, useColors, useTypography } from '@/theme';

import { BadgeArt } from './badge-art';
import { Button } from './button';
import { Contours } from './contours';
import { Tick } from './controls';
import { Txt } from './text';

/**
 * Share card. Carries no app name unless the user ticks "Add the LastSip name
 * to this card", which starts unticked every time the card is shown.
 * The privacy line always sits above the share button.
 */
export function ShareCard({ text, badge }: { text: string; badge?: string }) {
  const { radius } = useTypography();
  const c = useColors();
  const [sharing, setSharing] = useState(false);
  const [withName, setWithName] = useState(false);
  const ref = useRef<ComponentRef<typeof View>>(null);

  const share = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      try {
        if (await Sharing.isAvailableAsync()) {
          if (!ref.current) return;
          const uri = await captureRef(ref, { format: 'png', quality: 1, result: 'tmpfile' });
          if (ref.current) await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: days.SHARE_BUTTON });
          return;
        }
      } catch {
        // A device without image sharing can still share the approved text.
      }
      if (ref.current) await Share.share({ message: withName ? `${text} (LastSip)` : text });
    } catch {
      // The system sheet can reject when no share target is available.
    } finally {
      setSharing(false);
    }
  };

  return (
    <View style={{ gap: spacing.sm }}>
      <View
        ref={ref}
        collapsable={false}
        style={{ backgroundColor: c.hero, borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden', padding: spacing.lg, paddingBottom: 80, alignItems: 'center', gap: spacing.sm }}
      >
        <Contours />
        <BadgeArt earned size={72} />
        {badge ? (
          <Txt variant="label" style={{ color: c.win, textAlign: 'center' }}>
            {badge}
          </Txt>
        ) : null}
        <Txt variant="heading" style={{ color: c.onHero, textAlign: 'center' }}>
          {text}
        </Txt>
        {withName ? (
          <Txt variant="label" style={{ color: c.win }}>
            LastSip
          </Txt>
        ) : null}
      </View>
      <Tick label={days.SHARE_NAME_TICK} checked={withName} onChange={(v) => { if (!sharing) setWithName(v); }} />
      <Txt variant="caption" tone="soft">
        {days.PRIVACY_LINE}
      </Txt>
      <Button title={days.SHARE_BUTTON} icon="share" loading={sharing} variant="secondary" onPress={() => void share()} />
    </View>
  );
}
