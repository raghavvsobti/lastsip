import { Redirect, router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Choice, Field, Tick } from '@/components/controls';
import { CountryPicker } from '@/components/country-picker';
import { Bullets } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { env } from '@/config/env';
import { pending } from '@/content/app-strings';
import { support } from '@/content';
import { buildRequest, GROUP_CHOICES, groupsOpen, type GroupChoice } from '@/logic/community-signup';
import { dialFor, toE164, type Dial } from '@/logic/phone';
import { communityRequests } from '@/services/community-requests';
import { useApp } from '@/store';
import { spacing } from '@/theme';

// Optional direct invite links, in group order (Mixed, Women only, Men only). Used only when set.
const invites = [
  env.whatsappInviteUrl,
  process.env.EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL?.trim(),
  process.env.EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL?.trim(),
];

/**
 * Join a WhatsApp group. Opens after Day 7. The user gives a name and a WhatsApp number and ticks
 * two consents. The request is saved on the phone for the team (src/services/community-requests.ts).
 * A direct invite link shows only when one is set.
 */
export default function JoinGroup() {
  const L = pending.community;
  const W = support.whatsapp;
  const open = useApp((s) => groupsOpen(s.program.completedAt));
  const savedName = useApp((s) => s.firstName);
  const startedAt = useApp((s) => s.consentAt);
  const [name, setName] = useState(savedName ?? '');
  const [dial, setDial] = useState<Dial>(() => dialFor(currentRegion().code));
  const [national, setNational] = useState('');
  const [group, setGroup] = useState<GroupChoice>('mixed');
  const [shareOk, setShareOk] = useState(false);
  const [seeOk, setSeeOk] = useState(false);
  const [touched, setTouched] = useState(false);
  const [saved, setSaved] = useState(false);
  const [inviteOk, setInviteOk] = useState(false);
  const [inviteFailed, setInviteFailed] = useState(false);

  if (!open) return <Redirect href="/community" />;

  const phone = toE164(dial.dial, national);
  const nameOk = name.trim().length > 0;
  const ready = nameOk && phone !== null && shareOk && seeOk;
  const invite = invites[GROUP_CHOICES.indexOf(group)];
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const save = () => {
    setTouched(true);
    if (!ready || !phone) return;
    const now = Date.now();
    communityRequests.save(buildRequest({ id: `${now}-${Math.random().toString(36).slice(2, 8)}`, name, phone, country: dial.iso, group, startedAt, now }));
    setSaved(true);
  };

  const openInvite = async () => {
    if (!invite) return;
    try {
      await WebBrowser.openBrowserAsync(invite);
      setInviteFailed(false);
    } catch {
      setInviteFailed(true);
    }
  };

  return (
    <Screen topBar={<TopBar />}>
      <Title>{L.title}</Title>
      <Txt variant="bodyLarge">{L.intro}</Txt>
      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{W.knowIntro}</Txt>
        <Bullets items={W.know} />
      </Card>
      <Txt variant="callout">{W.private}</Txt>

      {saved ? (
        <Card style={{ gap: spacing.sm }}>
          <Txt variant="heading" accessibilityRole="header">{L.saved}</Txt>
          <Txt variant="callout" tone="soft">{L.savedMore}</Txt>
          <Button title={L.again} variant="secondary" onPress={() => { setSaved(false); setNational(''); setShareOk(false); setSeeOk(false); setTouched(false); }} />
        </Card>
      ) : (
        <View style={{ gap: spacing.md }}>
          <Field
            label={L.nameLabel}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="given-name"
            maxLength={60}
            note={touched && !nameOk ? L.nameNote : null}
          />
          <CountryPicker value={dial} onChange={setDial} />
          <Field
            label={L.phoneLabel}
            helper={L.phoneHelper}
            prefix={`+${dial.dial}`}
            value={national}
            onChangeText={setNational}
            keyboardType="phone-pad"
            autoComplete="tel"
            maxLength={20}
            note={(touched || national.length > 8) && phone === null ? L.phoneNote : null}
          />
          <Txt variant="heading" accessibilityRole="header">{L.groupLabel}</Txt>
          <View accessibilityRole="radiogroup" accessibilityLabel={L.groupLabel} style={{ gap: spacing.xs }}>
            {GROUP_CHOICES.map((g, i) => (
              <Choice key={g} label={L.groups[i]} selected={group === g} onPress={() => { setGroup(g); setInviteOk(false); setInviteFailed(false); }} />
            ))}
          </View>
          <Card style={{ gap: spacing.xs }}>
            <Tick label={L.consentShare} checked={shareOk} onChange={setShareOk} />
            <Tick label={L.consentSee} checked={seeOk} onChange={setSeeOk} />
          </Card>
          <Txt variant="caption" tone="soft">{L.privacy}</Txt>
          <Button title={L.rulesLink} variant="ghost" onPress={() => router.push('/groups/rules')} />
          <Button title={L.save} disabled={!ready} onPress={save} />
        </View>
      )}

      {invite ? (
        <Card style={{ gap: spacing.sm }}>
          <Tick label={W.tick} checked={inviteOk} onChange={setInviteOk} />
          <Button title={inviteFailed ? L.inviteFailed : L.openInvite} variant="secondary" disabled={!inviteOk} onPress={() => void openInvite()} />
        </Card>
      ) : null}

      <Button title={W.buttons.inApp} variant="secondary" onPress={() => router.replace('/groups/rules')} />
      <Button title={W.buttons.notNow} variant="ghost" onPress={back} />
    </Screen>
  );
}
