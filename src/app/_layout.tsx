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
import { useColorScheme } from 'react-native';

import { NotificationBridge } from '@/services/notification-bridge';
import { useApp } from '@/store';
import { palette } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const consented = useApp((s) => s.consentAt !== undefined);
  const [loaded, error] = useFonts({
    BricolageGrotesque_500Medium,
    BricolageGrotesque_600SemiBold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const p = palette[scheme];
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
          <Stack.Screen name="lesson/[day]" options={{ gestureEnabled: false }} />
          <Stack.Screen name="sos" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="unwell" options={{ presentation: 'modal' }} />
          <Stack.Screen name="emergency" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="check-in" options={{ presentation: 'modal' }} />
          <Stack.Screen name="slip" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
          <Stack.Screen name="milestone" options={{ presentation: 'modal' }} />
        </Stack.Protected>
      </Stack>
      {consented ? <NotificationBridge /> : null}
    </ThemeProvider>
  );
}
