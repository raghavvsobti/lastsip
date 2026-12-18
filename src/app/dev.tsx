import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { dev } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { sync } from '@/services/sync';
import type { ProgramDay } from '@/logic/program';
import { devActions } from '@/store/dev-actions';
import { spacing } from '@/theme';

const DAYS: ProgramDay[] = [0, 1, 2, 3, 4, 5, 6, 7];
const FREE = [0, 3, 7, 30, 90];

/** Hidden developer panel (Profile, tap the version label 5 times). EXPO_PUBLIC_DEV_TOOLS builds only. */
export default function DevPanel() {
  // Emulator smoke test only (APK built with EXPO_PUBLIC_SMOKE_SEED): lastsip://dev?free=7 finishes the
  // course so the after-Day-7 screens (Progress, Tools) can be opened. Ignored in every other build.
  const { free } = useLocalSearchParams<{ free?: string }>();
  const smokeFree = env.devTools && process.env.EXPO_PUBLIC_SMOKE_SEED && free !== undefined ? Number(free) : NaN;
  useEffect(() => {
    if (!Number.isInteger(smokeFree) || smokeFree < 0 || smokeFree > 3650) return;
    devActions.fakeDaysFree(smokeFree);
    router.replace('/');
  }, [smokeFree]);
  if (!env.devTools) return <Redirect href="/" />;
  const home = () => router.replace('/');
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{dev.title}</Title>
      <Txt variant="caption" tone="soft">
        {dev.note}
      </Txt>

      <Card style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{dev.jumpTo}</Txt>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          {DAYS.map((d) => (
            <Button
              key={d}
              title={String(d)}
              variant="secondary"
              style={{ minWidth: 64 }}
              onPress={() => {
                devActions.jumpTo(d);
                home();
              }}
            />
          ))}
        </View>
      </Card>

      <Card style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{dev.fakeFree}</Txt>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          {FREE.map((n) => (
            <Button
              key={n}
              title={String(n)}
              variant="secondary"
              style={{ minWidth: 64 }}
              onPress={() => {
                devActions.fakeDaysFree(n);
                home();
              }}
            />
          ))}
        </View>
      </Card>

      <Card style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{dev.savedCopies}</Txt>
        {sync.backups().length === 0 ? <Txt variant="caption" tone="soft">{dev.noSavedCopies}</Txt> : null}
        {sync.backups().map((b, i) => (
          <Button
            key={b.at}
            title={`${dev.restore}: ${fill(b.reason === 'from_account' ? dev.copyFromAccount : dev.copyFromPhone, { date: new Date(b.at).toLocaleString() })}`}
            variant="secondary"
            onPress={() => {
              if (sync.restoreBackup(i)) home();
            }}
          />
        ))}
      </Card>

      <Button title={dev.passWait} variant="secondary" onPress={() => { devActions.passWait(); home(); }} />
      <Button title={dev.resetProgress} variant="secondary" onPress={() => { devActions.resetProgress(); home(); }} />
      <Button title={dev.clearOnboarding} variant="sosSoft" onPress={() => devActions.clearOnboarding()} />
    </Screen>
  );
}
