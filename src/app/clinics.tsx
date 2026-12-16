import { Linking, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { CLINICS } from '@/config/clinics';
import { currentRegion } from '@/config/countries';
import { app } from '@/content';
import { fill } from '@/logic/copy';
import { call } from '@/services/calls';
import { spacing } from '@/theme';

/** Clinic and helpline list for the user's country. */
export default function Clinics() {
  const L = app.clinicList;
  const region = currentRegion();
  const list = (region.code && CLINICS[region.code]) || [];
  return (
    <Screen topBar={<TopBar />}>
      <Title>{L.title}</Title>
      <Txt variant="bodyLarge">{L.top}</Txt>
      {list.length === 0 ? (
        <>
          <Reply text={fill(L.empty, { 'local emergency number': region.emergency })} />
          <Button title={`${L.buttons.call} ${region.emergency}`} icon="phone" variant="secondary" onPress={() => void call(region.emergency)} />
        </>
      ) : (
        list.map((e) => (
          <Card key={e.name} style={{ gap: spacing.sm }}>
            <Txt variant="bodyStrong">{`${e.name} · ${e.kind === 'clinic' ? L.kinds.clinic : L.kinds.helpline} · ${L.phone}`}</Txt>
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Button title={L.buttons.call} icon="phone" style={{ flex: 1 }} onPress={() => void call(e.phone)} />
              {e.address ? (
                <Button
                  title={L.buttons.directions}
                  variant="secondary"
                  style={{ flex: 1 }}
                  onPress={() => void Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(e.address!)}`)}
                />
              ) : null}
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}
