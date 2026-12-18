import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Text, View } from 'react-native';

import { Button } from '@/components/button';
import { pending } from '@/content/app-strings';
import { initAuth, useAuth } from '@/services/auth';
import { NotificationBridge } from '@/services/notification-bridge';
import { retryStorage, useApp, useStorageFailure } from '@/store';
import { isDarkTheme, spacing, themeFonts, useColors, useThemeId } from '@/theme';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);
// Never leave the user on the splash screen: hide it after 5 s whatever happens.
setTimeout(() => void SplashScreen.hideAsync().catch(() => undefined), 5000);

/** Shown if a screen fails to draw, instead of a frozen splash screen. */
export function ErrorBoundary({ error, retry }: { error: Error; retry: () => Promise<void> }) {
  const p = useColors();
  useEffect(() => {
    void SplashScreen.hideAsync().catch(() => undefined);
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md, backgroundColor: p.background }}>
      <Text style={{ fontSize: 20, fontWeight: '600', color: p.text }}>Something went wrong</Text>
      <Text selectable style={{ fontSize: 13, color: p.text }}>{String(error?.message ?? error)}</Text>
      <Button title="Try again" onPress={() => void retry()} />
    </View>
  );
}

export default function RootLayout() {
  const scheme = isDarkTheme(useThemeId()) ? 'dark' : 'light';
  const consented = useApp((s) => s.consentAt !== undefined);
  const { status, authed } = useAuth();
  const failure = useStorageFailure();
  const [loaded, error] = useFonts(themeFonts);
  const p = useColors();

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync().catch(() => undefined);
  }, [loaded, error]);

  useEffect(() => {
    void initAuth();
  }, []);

  // The saved sign-in is read from secure storage first (no internet needed).
  if ((!loaded && !error) || status === 'loading') return null;

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  const retry = <Button title={pending.video.retry} icon="alert" onPress={retryStorage} />;
  if (failure === 'load' || failure === 'clear') {
    return (
      <View style={{ flex: 1, backgroundColor: p.background, justifyContent: 'center', padding: spacing.lg }}>
        {retry}
      </View>
    );
  }
  const theme = {
    ...base,
    colors: { ...base.colors, background: p.background, card: p.surface, text: p.text, primary: p.primary, border: p.border },
  };

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: p.background } }}>
        {/* First screens: age check, sign-in, consent. Users who agreed before accounts only see sign-in. */}
        <Stack.Protected guard={!consented}>
          <Stack.Screen name="age" />
        </Stack.Protected>
        <Stack.Protected guard={!authed || !consented}>
          <Stack.Screen name="auth" />
        </Stack.Protected>
        <Stack.Protected guard={!consented}>
          <Stack.Screen name="consent" />
        </Stack.Protected>
        <Stack.Protected guard={consented && authed}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="badges" />
          <Stack.Screen name="breathing" />
          <Stack.Screen name="clinics" />
          <Stack.Screen name="coach/book" />
          <Stack.Screen name="coach/index" />
          <Stack.Screen name="coach/rate" />
          <Stack.Screen name="contact" />
          <Stack.Screen name="day/[day]" />
          <Stack.Screen name="dev" />
          <Stack.Screen name="doctor" />
          <Stack.Screen name="doctor-help" />
          <Stack.Screen name="doctor-summary" />
          <Stack.Screen name="help-someone" />
          <Stack.Screen name="evening-plan" />
          <Stack.Screen name="goal" />
          <Stack.Screen name="groups/join" />
          <Stack.Screen name="groups/rules" />
          <Stack.Screen name="health-numbers" />
          <Stack.Screen name="mentor" />
          <Stack.Screen name="my-day7" />
          <Stack.Screen name="my-promise" />
          <Stack.Screen name="no-line" />
          <Stack.Screen name="my-lines" />
          <Stack.Screen name="first-weeks" />
          <Stack.Screen name="medicine" />
          <Stack.Screen name="numbers" />
          <Stack.Screen name="reasons" />
          <Stack.Screen name="record" />
          <Stack.Screen name="script" />
          <Stack.Screen name="sleep" />
          <Stack.Screen name="story" />
          <Stack.Screen name="timeline" />
          <Stack.Screen name="diary" />
          <Stack.Screen name="doctor-card" />
          <Stack.Screen name="exercise/[id]" options={{ gestureEnabled: false }} />
          <Stack.Screen name="ongoing/[id]" options={{ gestureEnabled: false }} />
          <Stack.Screen name="one-hour" options={{ presentation: 'modal' }} />
          <Stack.Screen name="shopping-list" />
          <Stack.Screen name="wait-timer" options={{ gestureEnabled: false }} />
          <Stack.Screen name="lesson/[day]" options={{ gestureEnabled: false }} />
          <Stack.Screen name="sos" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="unwell" options={{ presentation: 'modal' }} />
          <Stack.Screen name="emergency" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="crisis" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="check-in" options={{ presentation: 'modal' }} />
          <Stack.Screen name="slip" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
          <Stack.Screen name="milestone" options={{ presentation: 'modal' }} />
        </Stack.Protected>
      </Stack>
      {failure === 'save' ? (
        <View style={{ backgroundColor: p.background, paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}>{retry}</View>
      ) : null}
      {consented && authed ? <NotificationBridge /> : null}
    </ThemeProvider>
  );
}
