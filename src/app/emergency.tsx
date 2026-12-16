import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Bullets, SourceLinks } from '@/components/copy-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { support } from '@/content';
import { pending } from '@/content/app-strings';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { call } from '@/services/calls';
import { useApp } from '@/store';
import { spacing, useColors } from '@/theme';

/** Emergency screen: red header, white background, large text. The number comes from the phone's country (default 998). */
export default function Emergency() {
  const E = support.emergency;
  const c = useColors();
  const insets = useSafeAreaInsets();
  const region = currentRegion();
  const n = region.emergency;
  const contact = useApp((s) => s.contact);
  const lastDrink = useApp((s) => s.freeSince);
  const date = lastDrink ? new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(lastDrink) : null;
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <View style={{ backgroundColor: c.sos, paddingTop: insets.top + spacing.sm, paddingBottom: spacing.md, paddingHorizontal: spacing.lg, gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Icon name="alert" color={c.onSos} size={28} strokeWidth={2} />
          <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={pending.a11y.close} hitSlop={8} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" color={c.onSos} size={26} strokeWidth={2} />
          </Pressable>
        </View>
        <Txt variant="title" accessibilityRole="header" tone="onSos">
          {E.title}
        </Txt>
        <Txt variant="bodyLarge" tone="onSos">
          {fill(E.lead, { 'local emergency number': n })}
        </Txt>
      </View>
      <Screen background={c.surface} contentStyle={{ paddingTop: spacing.md }}>
        <Bullets items={E.signs} variant="bodyLarge" />
        <Button title={fill(E.call, { 'local emergency number': n })} variant="sos" icon="phone" onPress={() => void call(n)} style={{ minHeight: 64 }} />
        {contact ? (
          <Button title={fill(E.callContact, { 'contact name': contact.name })} variant="secondary" icon="phone" onPress={() => void call(contact.phone)} />
        ) : (
          <Button title={E.addContact} variant="secondary" onPress={() => router.push('/contact')} />
        )}
        <Card tone="sunk">
          <Txt variant="bodyLarge">
            {date ? fill(E.tell, { 'date of last drink': date }) : E.tellNoDate}
          </Txt>
        </Card>
        <Txt variant="heading">
          {E.waitTitle}
        </Txt>
        <Bullets items={E.wait} variant="bodyLarge" />
        <Txt variant="heading">
          {E.fitTitle}
        </Txt>
        <Bullets items={E.fit} variant="bodyLarge" />
        <SourceLinks tags={E.fit.flatMap(sourcesOf)} />
        <Txt variant="callout" tone="soft">
          {stripSources(E.why)}
        </Txt>
        <Card tone="tint" style={{ gap: spacing.sm }}>
          <Txt variant="heading">{E.notEmergency.heading}</Txt>
          <Txt variant="body">{stripSources(E.notEmergency.text)}</Txt>
          {region.helpline ? <Button title={E.notEmergency.helpline} variant="secondary" icon="phone" onPress={() => void call(region.helpline!)} /> : null}
          <Button title={E.notEmergency.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
        </Card>
        <SourceLinks tags={[...sourcesOf(E.why), ...sourcesOf(E.notEmergency.text)]} />
        <Txt variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          {E.footer}
        </Txt>
      </Screen>
    </View>
  );
}
