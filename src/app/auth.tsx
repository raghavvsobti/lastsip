import { Redirect, router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { Linking, Pressable, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { HeroArt } from '@/components/hero-art';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { ThemeWordmark } from '@/components/theme-logo';
import { env } from '@/config/env';
import { pending } from '@/content/app-strings';
import { authConfigured, canContinueWithoutAccount, firstScreen, type SignInFailure } from '@/logic/auth';
import { continueWithoutAccount, signInWithGoogle, useAuth } from '@/services/auth';
import { useApp } from '@/store';
import { hasPassedAgeCheck } from '@/store/age-gate';
import { spacing, useColors, useTypography } from '@/theme';

const A = pending.auth;

const errorText: Record<SignInFailure, string> = {
  cancelled: A.errors.cancelled,
  network: A.errors.network,
  play_services: A.errors.playServices,
  not_configured: A.errors.notConfigured,
  failed: A.errors.failed,
};

function openLink(url: string) {
  void WebBrowser.openBrowserAsync(url).catch(() => Linking.openURL(url).catch(() => undefined));
}

/** Sign-in. Comes after the age check and before consent. Required in every build with setup. */
export default function SignIn() {
  const { radius } = useTypography();
  const { height } = useWindowDimensions();
  const c = useColors();
  const { authed } = useAuth();
  const consented = useApp((s) => s.consentAt !== undefined);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<SignInFailure | undefined>();
  const configured = authConfigured(env);
  const step = firstScreen({ consented, authed, agePassed: hasPassedAgeCheck() });

  useEffect(() => {
    // Signed in (or restored from the account): go on to consent, or into the app.
    if (step === 'consent') router.replace('/consent');
    else if (step === 'app') router.replace('/');
  }, [step]);

  if (step === 'age') return <Redirect href="/age" />;

  async function signIn() {
    setBusy(true);
    setFailure(undefined);
    const result = await signInWithGoogle();
    setBusy(false);
    if (!result.ok) setFailure(result.reason);
  }

  const candidates: { label: string; url: string }[] = [
    { label: A.privacyLink, url: env.privacyUrl },
    { label: A.termsLink, url: env.termsUrl },
  ];
  const links = candidates.filter((l) => /^https?:\/\//i.test(l.url));

  return (
    <Screen
      contentStyle={{ gap: spacing.lg }}
      footer={
        configured ? (
          <Button title={failure && failure !== 'cancelled' ? A.retry : A.button} icon="user" onPress={signIn} loading={busy} />
        ) : canContinueWithoutAccount({ configured, devTools: env.devTools }) ? (
          <Button title={A.continueWithout} onPress={() => void continueWithoutAccount()} />
        ) : null
      }
    >
      <ThemeWordmark />
      <View style={{ borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden' }}>
        <HeroArt height={Math.min(220, Math.round(height * 0.25))} />
      </View>
      {configured ? (
        <>
          <Txt variant="display" accessibilityRole="header">{A.title}</Txt>
          <Txt variant="bodyLarge" tone="soft">{A.body}</Txt>
          {busy ? <Txt variant="callout" tone="soft" accessibilityLiveRegion="polite">{authed ? A.restoring : A.working}</Txt> : null}
          {failure ? <Reply text={errorText[failure]} tone="sos" /> : null}
          <Txt variant="caption" tone="muted">{A.privacy}</Txt>
          {links.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
              {links.map((l) => (
                <Pressable key={l.url} accessibilityRole="link" onPress={() => openLink(l.url)} style={{ minHeight: 44, justifyContent: 'center' }}>
                  <Txt variant="bodyStrong" style={{ color: c.primary }}>{l.label}</Txt>
                </Pressable>
              ))}
            </View>
          ) : null}
        </>
      ) : (
        <>
          <Txt variant="display" accessibilityRole="header">{A.notSetUp}</Txt>
          <Txt variant="bodyLarge" tone="soft">{A.notSetUpNote}</Txt>
        </>
      )}
    </Screen>
  );
}
