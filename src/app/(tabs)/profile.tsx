import Constants from 'expo-constants';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Alert, Pressable, Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Group } from '@/components/group';
import { Sheet } from '@/components/sheet';
import { Choice, Field } from '@/components/controls';
import { Row } from '@/components/row';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { ThemePicker } from '@/components/theme-picker';
import { env } from '@/config/env';
import { after, app, day0, exercises, later } from '@/content';
import { dev, pending } from '@/content/app-strings';
import { courseFinished } from '@/logic/course';
import { ToolsContent } from '@/screens/tools-content';
import { useDevTap } from '@/hooks/use-dev-tap';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { checkInOptions, defaultFrequency } from '@/logic/checkin-plan';
import { fill } from '@/logic/copy';
import { programDayNumber } from '@/logic/exercises';
import { dateStart, DOCTOR_OUTCOMES, showsDay7DatePicker } from '@/logic/day7';
import { deleteAccount, saveBeforeSignOut, signOut, useAuth } from '@/services/auth';
import { cancelAll } from '@/services/notifications';
import { useSyncStatus } from '@/services/sync';
import { deleteRecording } from '@/services/recording';
import { resetState, setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive } from '@/store/derived';
import { eActions } from '@/store/e-actions';
import type { Voice } from '@/store/state';
import { spacing, useColors } from '@/theme';

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 60, gap: spacing.md, paddingHorizontal: spacing.md }}>
      <Txt variant="body" style={{ flex: 1 }}>
        {label}
      </Txt>
      <Switch
        value={value}
        onValueChange={(v) => {
          haptics.select();
          onChange(v);
        }}
        accessibilityLabel={label}
        trackColor={{ true: c.primary, false: c.surfaceSunk }}
        thumbColor={process.env.EXPO_OS === 'android' ? (value ? c.onPrimary : c.surface) : undefined}
        ios_backgroundColor={c.surfaceSunk}
      />
    </View>
  );
}

export default function ProfileTab() {
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  const showsDoctorPlan = d.program.route === 'withdrawal' || d.program.route === 'medicine' || (d.program.pregnancy ?? 'none').endsWith('_dependent');
  const outcome = s.doctorPlan.outcome;
  const planLine = outcome ? day0.doctorPlan.options[DOCTOR_OUTCOMES.indexOf(outcome)] : day0.doctorPlan.options[5];
  const showsDay7Row =
    Boolean(s.plan.day7Date) &&
    d.program.completedAt[7] === undefined &&
    showsDay7DatePicker({ route: d.program.route ?? 'safe', baby: d.program.pregnancy ?? 'none', alreadyStopped: d.program.alreadyStopped, redo: d.program.redo, doctorPlan: d.program.doctorPlan }, '0.6d');
  const fmtDay = (key: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(new Date(dateStart(key)));
  const P = app.profile;
  const R = P.rows;
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(s.firstName ?? '');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [freqOpen, setFreqOpen] = useState(false);
  const versionTap = useDevTap(() => router.push('/dev'));
  const auth = useAuth();
  const syncStatus = useSyncStatus();
  const AC = pending.auth.profile;
  const signedIn = auth.status === 'signedIn' && auth.user !== null;
  const syncLine = syncStatus.state === 'update_needed' ? AC.updateNeeded : syncStatus.unsaved ? AC.unsaved : AC.saved;
  const voices: { id: Voice; label: string }[] = [
    { id: 'female', label: R.voice.female },
    { id: 'male', label: R.voice.male },
    ...(s.recordingUri ? [{ id: 'mine' as const, label: R.voice.mine }] : []),
  ];
  const programDay = s.program.completedAt[7] !== undefined ? programDayNumber(s.program.completedAt[7], now) : 0;
  const freqOptions = checkInOptions(later.profileE.checkIn.line, programDay);
  const currentFreq = s.checkinFrequency ?? defaultFrequency(programDay);
  const freqLine = freqOptions.find((o) => o.freq === currentFreq)?.label ?? freqOptions[0]?.label ?? '';
  const setReminder = (key: keyof typeof s.settings.reminders, v: boolean) =>
    setState((x) => ({ settings: { ...x.settings, reminders: { ...x.settings.reminders, [key]: v } }, ...(key === 'morning' ? { morningScriptAfter14: v } : {}) }));

  const confirmSignOut = async () => {
    // Send what is waiting first. If it fails, the warning says the latest changes are lost.
    const saved = await saveBeforeSignOut();
    Alert.alert(AC.signOutConfirm.title, saved ? AC.signOutConfirm.body : `${AC.signOutConfirm.body} ${AC.signOutConfirm.bodyUnsaved}`, [
      { text: AC.signOutConfirm.cancel, style: 'cancel' },
      { text: AC.signOutConfirm.confirm, style: 'destructive', onPress: () => void signOut() },
    ]);
  };

  const confirmDeleteAccount = () =>
    Alert.alert(AC.deleteConfirm.title, AC.deleteConfirm.body, [
      { text: AC.deleteConfirm.cancel, style: 'cancel' },
      {
        text: AC.deleteConfirm.confirm,
        style: 'destructive',
        onPress: () =>
          void deleteAccount().then((r) => Alert.alert(r.ok ? AC.deleteConfirm.done : AC.deleteConfirm.failed)),
      },
    ]);

  const confirmDelete = () =>
    Alert.alert(P.deleteConfirm.title, P.deleteConfirm.body, [
      { text: P.deleteConfirm.cancel, style: 'cancel' },
      {
        text: P.deleteConfirm.confirm,
        style: 'destructive',
        onPress: () => {
          void cancelAll();
          resetState(() => Alert.alert(P.deleteConfirm.done), deleteRecording);
        },
      },
    ]);

  return (
    <Screen contentStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
      <Txt variant="display" accessibilityRole="header">
        {P.title}
      </Txt>

      <ThemePicker />

      <Group>
        <Row icon="user" label={R.firstName.label} line={s.firstName ?? R.firstName.empty} action={R.firstName.action} onPress={() => {
          setName(s.firstName ?? '');
          setEditingName(true);
        }} />
        <Row icon="heart" label={R.reasons.label} line={s.reasons[0]} action={R.reasons.action} onPress={() => router.push('/reasons')} />
        <Row icon="glass" label={R.numbers.label} line={R.numbers.line} action={R.numbers.action} onPress={() => router.push('/numbers')} />
        {/* "My Day 7": users who saw 0.6d, until Day 7 is done. "My doctor's plan": withdrawal and medicine routes and _dependent flags. */}
        {showsDay7Row ? (
          <Row icon="calendar" label={R.day7.label} line={fill(R.day7.line, { 'Day 7 weekday': fmtDay(s.plan.day7Date!, { weekday: 'long' }), 'Day 7 date': fmtDay(s.plan.day7Date!, { day: 'numeric', month: 'long' }) })} action={R.day7.action} onPress={() => router.push('/my-day7')} />
        ) : null}
        {showsDoctorPlan ? (
          <Row icon="shield" label={R.doctorPlan.label} line={planLine} action={R.doctorPlan.action} onPress={() => router.push('/doctor')} />
        ) : null}
        <Row icon="heart" label={R.health.label} line={R.health.line} action={R.health.action} onPress={() => router.push('/health-numbers')} />
        <Row icon="phone" label={R.contact.label} line={s.contact?.name ?? R.contact.empty} action={R.contact.action} onPress={() => router.push('/contact')} />
      </Group>

      <Group title={R.reminders.label}>
        <Toggle label={fill(R.reminders.morning, { time: s.numbers?.wakeTime ?? '' })} value={s.settings.reminders.morning} onChange={(v) => setReminder('morning', v)} />
        <Toggle label={fill(R.reminders.trigger, { time: s.numbers?.drinkingTime ?? '' })} value={s.settings.reminders.trigger} onChange={(v) => setReminder('trigger', v)} />
        <Toggle label={fill(R.reminders.night, { time: s.numbers?.bedTime ?? '' })} value={s.settings.reminders.night} onChange={(v) => setReminder('night', v)} />
        <Toggle label={R.reminders.checkIn} value={s.settings.reminders.checkIn} onChange={(v) => setReminder('checkIn', v)} />
      </Group>

      {d.afterMode ? (
        <Group>
          <Row icon="message" label={later.profileE.checkIn.label} line={freqLine} action={later.profileE.checkIn.action} onPress={() => setFreqOpen(true)} />
          <Toggle label={later.profileE.datingTips.label} value={s.datingTips !== false} onChange={(v) => eActions.setDatingTips(v)} />
          {s.guide?.status === 'training' ? (
            <Row icon="award" label={later.profileE.guideTraining.label} line={fill(later.profileE.guideTraining.line, { part: 0 })} action={later.profileE.guideTraining.action} onPress={() => Alert.alert(pending.guideTraining.notReady)} />
          ) : null}
        </Group>
      ) : null}

      <Group footer={R.privateNotifications.line}>
        <Toggle
          label={R.privateNotifications.label}
          value={s.settings.privateNotifications}
          onChange={(v) => setState((x) => ({ settings: { ...x.settings, privateNotifications: v } }))}
        />
      </Group>

      {!courseFinished(s.program) ? (
        // The Tools tab shows after Day 7. Until then the same tools live here.
        <View style={{ gap: spacing.md }}>
          <Txt variant="heading" accessibilityRole="header">{after.tools.title}</Txt>
          <ToolsContent />
        </View>
      ) : null}

      <Group>
        <Row icon="mic" label={R.voice.label} line={voices.find((v) => v.id === s.voice)?.label ?? R.voice.female} action={R.voice.action} onPress={() => setVoiceOpen(true)} />
        <Row icon="award" label={R.badges.label} line={fill(R.badges.line, { earned: d.earned.size })} action={R.badges.action} onPress={() => router.push('/badges')} />
        <Row icon="shield" label={R.clinic.label} line={R.clinic.line} action={R.clinic.action} onPress={() => router.push('/clinics')} />
        <Row icon="heart" label={exercises.doctorCard.rowLabel} line={exercises.doctorCard.topProfile} action={R.clinic.action} onPress={() => router.push('/doctor-card')} />
        <Row icon="alert" danger label={R.unwell.label} line={R.unwell.line} action={R.unwell.action} onPress={() => router.push('/unwell')} />
      </Group>

      {signedIn ? (
        <Group title={AC.label}>
          <Row icon="user" label={auth.user?.email ? fill(AC.signedInAs, { email: auth.user.email }) : AC.noEmail} line={syncLine} />
          <Row icon="lock" label={AC.signOut.label} line={AC.signOut.line} action={AC.signOut.action} onPress={() => void confirmSignOut()} />
        </Group>
      ) : null}

      <Group>
        <Row icon="lock" label={R.privacy.label} line={R.privacy.line} action={env.privacyUrl ? R.privacy.action : undefined} onPress={env.privacyUrl ? () => void WebBrowser.openBrowserAsync(env.privacyUrl).catch(() => undefined) : undefined} />
        {signedIn ? (
          <Row label={AC.delete.label} line={AC.delete.line} action={AC.delete.action} danger onPress={confirmDeleteAccount} />
        ) : (
          <Row label={R.delete.label} line={R.delete.line} action={R.delete.action} danger onPress={confirmDelete} />
        )}
      </Group>

      <Txt variant="caption" tone="muted" style={{ textAlign: 'center' }}>
        {P.footer}
      </Txt>
      {/* Tapping the version 5 times opens the developer panel (EXPO_PUBLIC_DEV_TOOLS builds only). */}
      <Pressable onPress={versionTap} accessibilityRole="text" style={{ minHeight: 44, justifyContent: 'center' }}>
        <Txt variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          {fill(dev.version, { version: Constants.expoConfig?.version ?? '' })}
        </Txt>
      </Pressable>

      <Sheet visible={editingName} onClose={() => setEditingName(false)} title={R.firstName.label}>
        <Field value={name} onChangeText={setName} autoComplete="given-name" textContentType="givenName" maxLength={40} autoFocus returnKeyType="done" placeholder={R.firstName.label} />
        <Button
          title={day0.emergencyContact.buttons.save}
          onPress={() => {
            setState({ firstName: name.trim() || undefined });
            setEditingName(false);
          }}
        />
      </Sheet>

      <Sheet visible={freqOpen} onClose={() => setFreqOpen(false)} title={later.profileE.checkIn.label}>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {freqOptions.map((o) => (
            <Choice
              key={o.freq}
              label={o.label}
              selected={currentFreq === o.freq}
              onPress={() => {
                actions.setCheckinFrequency(o.freq);
                setFreqOpen(false);
              }}
            />
          ))}
        </View>
      </Sheet>

      <Sheet visible={voiceOpen} onClose={() => setVoiceOpen(false)} title={R.voice.label}>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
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
      </Sheet>
    </Screen>
  );
}
