// Web build (design screenshots only): a bottom tab bar that mirrors the native one.
import { Tabs } from 'expo-router';

import { app } from '@/content';
import { courseFinished } from '@/logic/course';
import { useApp } from '@/store';
import { useColors, useTypography } from '@/theme';

import { Icon, type IconName } from './icon';

const ICONS: Record<string, IconName> = { index: 'home', progress: 'award', community: 'message', tools: 'sos', profile: 'user' };

export function AppTabs() {
  const { fonts } = useTypography();
  const c = useColors();
  const afterCourse = useApp((s) => courseFinished(s.program));
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarActiveBackgroundColor: c.primaryTint,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: { backgroundColor: c.surface, borderTopColor: c.border, height: 64, paddingTop: 6 },
        tabBarLabelStyle: { fontFamily: fonts.bodySemi, fontSize: 11 },
        tabBarIcon: ({ color }) => <Icon name={ICONS[route.name] ?? 'home'} color={String(color)} size={22} />,
      })}
    >
      <Tabs.Screen name="index" options={{ title: app.tabs.home }} />
      <Tabs.Screen name="progress" options={{ title: app.tabs.progress, href: afterCourse ? undefined : null }} />
      <Tabs.Screen name="community" options={{ title: app.tabs.community }} />
      <Tabs.Screen name="tools" options={{ title: app.tabs.tools, href: afterCourse ? undefined : null }} />
      <Tabs.Screen name="profile" options={{ title: app.tabs.profile }} />
    </Tabs>
  );
}
