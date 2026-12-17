import Constants from 'expo-constants';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/card';
import { Choice, Field } from '@/components/controls';
import { Row } from '@/components/row';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { app, day0 } from '@/content';
import { dev } from '@/content/app-strings';
import { useDevTap } from '@/hooks/use-dev-tap';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { cancelAll } from '@/services/notifications';
import { deleteRecording } from '@/services/recording';
import { resetState, setState, useApp } from '@/store';
import { derive } from '@/store/derived';
import type { Voice } from '@/store/state';
import { spacing, useColors } from '@/theme';

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, gap: spacing.md }}>
      <Txt variant="callout" style={{ flex: 1 }}>
        {label}
      </Txt>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ true: c.primary, false: c.surfaceSunk }}
        thumbColor={process.env.EXPO_OS === 'android' ? c.surface : undefined}
      />
    </View>
  );
}

export default function ProfileTab() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  const P = app.profile;
  const R = P.rows;
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(s.firstName ?? '');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const versionTap = useDevTap(() => router.push('/dev'));
  const voices: { id: Voice; label: string }[] = [
    { id: 'female', label: R.voice.female },
    { id: 'male', label: R.voice.male },
    ...(s.recordingUri ? [{ id: 'mine' as const, label: R.voice.mine }] : []),
  ];
  const setReminder = (key: keyof typeof s.settings.reminders, v: boolean) =>
    setState((x) => ({ settings: { ...x.settings, reminders: { ...x.settings.reminders, [key]: v } } }));

  const confirmDelete = () =>
    Alert.alert(P.deleteConfirm.title, P.deleteConfirm.body, [
      { text: P.deleteConfirm.cancel, style: 'cancel' },
      {
        text: P.deleteConfirm.confirm,
        style: 'destructive',
        onPress: () => {
          void cancelAll();
          deleteRecording();
          resetState();
          Alert.alert(P.deleteConfirm.done);
        },
      },
    ]);

  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.sm }}>
      <Title style={{ marginBottom: spacing.xs }}>{P.title}</Title>

      {editingName ? (
        <Card style={{ gap: spacing.sm }}>
          <Field label={R.firstName.label} value={name} onChangeText={setName} autoComplete="given-name" maxLength={40} autoFocus />
          <Choice
            label={day0.emergencyContact.buttons.save}
            selected
            onPress={() => {
              setState({ firstName: name.trim() || undefined });
              setEditingName(false);
            }}
          />
        </Card>
      ) : (
        <Row label={R.firstName.label} line={s.firstName ?? R.firstName.empty} action={R.firstName.action} onPress={() => setEditingName(true)} />
      )}
      <Row label={R.reasons.label} line={s.reasons[0]} action={R.reasons.action} onPress={() => router.push('/reasons')} />
      <Row label={R.numbers.label} line={R.numbers.line} action={R.numbers.action} onPress={() => router.push('/numbers')} />

      <Card style={{ gap: spacing.xxs }}>
        <Txt variant="bodyStrong">{R.reminders.label}</Txt>
        <Toggle label={fill(R.reminders.morning, { time: s.numbers?.wakeTime ?? '' })} value={s.settings.reminders.morning} onChange={(v) => setReminder('morning', v)} />
        <Toggle label={fill(R.reminders.trigger, { time: s.numbers?.drinkingTime ?? '' })} value={s.settings.reminders.trigger} onChange={(v) => setReminder('trigger', v)} />
        <Toggle label={fill(R.reminders.night, { time: s.numbers?.bedTime ?? '' })} value={s.settings.reminders.night} onChange={(v) => setReminder('night', v)} />
        <Toggle label={R.reminders.checkIn} value={s.settings.reminders.checkIn} onChange={(v) => setReminder('checkIn', v)} />
      </Card>

      <Card style={{ gap: spacing.xxs }}>
        <Toggle
          label={R.privateNotifications.label}
          value={s.settings.privateNotifications}
          onChange={(v) => setState((x) => ({ settings: { ...x.settings, privateNotifications: v } }))}
        />
        <Txt variant="caption" tone="soft">
          {R.privateNotifications.line}
        </Txt>
      </Card>

      <Row label={R.voice.label} line={voices.find((v) => v.id === s.voice)?.label ?? R.voice.female} action={R.voice.action} onPress={() => setVoiceOpen(!voiceOpen)} />
      {voiceOpen ? (
        <View accessibilityRole="radiogroup" style={{ gap: spacing.xs }}>
          {voices.map((v) => (
            <Choice
              key={v.id}
              label={v.label}
              selected={s.voice === v.id}
              onPress={() => {
                setState({ voice: v.id });
                setVoiceOpen(false);
              }}
            />
          ))}
        </View>
      ) : null}

      <Row icon="phone" label={R.contact.label} line={s.contact?.name ?? R.contact.empty} action={R.contact.action} onPress={() => router.push('/contact')} />
      <Row icon="award" label={R.badges.label} line={fill(R.badges.line, { earned: d.earned.size })} action={R.badges.action} onPress={() => router.push('/badges')} />
      <Row icon="shield" label={R.clinic.label} line={R.clinic.line} action={R.clinic.action} onPress={() => router.push('/clinics')} />
      <Row icon="alert" danger label={R.unwell.label} line={R.unwell.line} action={R.unwell.action} onPress={() => router.push('/unwell')} />
      <Row label={R.privacy.label} line={R.privacy.line} action={R.privacy.action} onPress={env.privacyUrl ? () => void WebBrowser.openBrowserAsync(env.privacyUrl) : undefined} />
      <Row label={R.delete.label} line={R.delete.line} action={R.delete.action} onPress={confirmDelete} />
      <Txt variant="caption" tone="muted" style={{ textAlign: 'center', marginTop: spacing.md }}>
        {P.footer}
      </Txt>
      {/* Tapping the version 5 times opens the developer panel (EXPO_PUBLIC_DEV_TOOLS builds only). */}
      <Pressable onPress={versionTap} accessibilityRole="text" style={{ minHeight: 44, justifyContent: 'center' }}>
        <Txt variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          {fill(dev.version, { version: Constants.expoConfig?.version ?? '' })}
        </Txt>
      </Pressable>
    </ScrollView>
  );
}
