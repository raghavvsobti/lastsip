import { NativeTabs } from 'expo-router/native-tabs';

import { app } from '@/content';
import { courseFinished } from '@/logic/course';
import { useApp } from '@/store';
import { useColors, useTypography } from '@/theme';

/** The platform's real tab bar (UITabBar / Material bottom navigation). */
export function AppTabs() {
  const { fonts } = useTypography();
  const c = useColors();
  // Progress and Tools show only after Day 7 is complete.
  const afterCourse = useApp((s) => courseFinished(s.program));
  return (
    <NativeTabs
      backgroundColor={c.surface}
      tintColor={c.primary}
      disableTransparentOnScrollEdge
      labelVisibilityMode="labeled"
      rippleColor={c.border}
      iconColor={{ default: c.textMuted, selected: c.primary }}
      indicatorColor={c.primaryTint}
      labelStyle={{ default: { color: c.textMuted, fontFamily: fonts.bodyMedium }, selected: { color: c.primary, fontFamily: fonts.bodySemi } }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{app.tabs.home}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="progress" hidden={!afterCourse}>
        <NativeTabs.Trigger.Label>{app.tabs.progress}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'chart.bar', selected: 'chart.bar.fill' }} md="bar_chart" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="community">
        <NativeTabs.Trigger.Label>{app.tabs.community}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person.2', selected: 'person.2.fill' }} md="group" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tools" hidden={!afterCourse}>
        <NativeTabs.Trigger.Label>{app.tabs.tools}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'lifepreserver', selected: 'lifepreserver.fill' }} md="support" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>{app.tabs.profile}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }} md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
