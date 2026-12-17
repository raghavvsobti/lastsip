import { BricolageGrotesque_500Medium } from '@expo-google-fonts/bricolage-grotesque/500Medium';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Figtree_700Bold } from '@expo-google-fonts/figtree/700Bold';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Text, useColorScheme, View } from 'react-native';

import { Button } from '@/components/button';
import { pending } from '@/content/app-strings';
import { NotificationBridge } from '@/services/notification-bridge';
import { retryStorage, useApp, useStorageFailure } from '@/store';
import { palette, spacing } from '@/theme';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);
// Never leave the user on the splash screen: hide it after 5 s whatever happens.
setTimeout(() => void SplashScreen.hideAsync().catch(() => undefined), 5000);

/** Shown if a screen fails to draw, instead of a frozen splash screen. */
export function ErrorBoundary({ error, retry }: { error: Error; retry: () => Promise<void> }) {
  useEffect(() => {
    void SplashScreen.hideAsync().catch(() => undefined);
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md, backgroundColor: palette.light.background }}>
      <Text style={{ fontSize: 20, fontWeight: '600', color: palette.light.text }}>Something went wrong</Text>
      <Text selectable style={{ fontSize: 13, color: palette.light.text }}>{String(error?.message ?? error)}</Text>
      <Button title="Try again" onPress={() => void retry()} />
    </View>
  );
}

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const consented = useApp((s) => s.consentAt !== undefined);
  const failure = useStorageFailure();
  const [loaded, error] = useFonts({
    BricolageGrotesque_500Medium,
    BricolageGrotesque_600SemiBold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync().catch(() => undefined);
  }, [loaded, error]);

  if (!loaded && !error) return null;

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const p = palette[scheme];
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
        <Stack.Protected guard={!consented}>
          <Stack.Screen name="age" />
          <Stack.Screen name="consent" />
        </Stack.Protected>
        <Stack.Protected guard={consented}>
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
          <Stack.Screen name="evening-plan" />
          <Stack.Screen name="goal" />
          <Stack.Screen name="groups/join" />
          <Stack.Screen name="groups/rules" />
          <Stack.Screen name="mentor" />
          <Stack.Screen name="no-line" />
          <Stack.Screen name="numbers" />
          <Stack.Screen name="reasons" />
          <Stack.Screen name="record" />
          <Stack.Screen name="script" />
          <Stack.Screen name="sleep" />
          <Stack.Screen name="story" />
          <Stack.Screen name="timeline" />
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
      {consented ? <NotificationBridge /> : null}
    </ThemeProvider>
  );
}
