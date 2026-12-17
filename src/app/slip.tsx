import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Choice, Field, Reply } from '@/components/controls';
import { HeroArt } from '@/components/hero-art';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { after } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill, stripSources } from '@/logic/copy';
import { totalFreeDays } from '@/logic/streak';
import { getState } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

type Step = 'thanks' | 'howMuch' | 'what' | 'counts' | 'help';

/** Slip flow: no harsh reset. Free days so far stay counted; the counter restarts. */
export default function Slip() {
  const { radius } = useTypography();
  const S = after.slip;
  const c = useColors();
  const [step, setStep] = useState<Step>('thanks');
  const [amount, setAmount] = useState<number | null>(null);
  const [causes, setCauses] = useState<string[]>([]);
  const [otherOn, setOtherOn] = useState(false);
  const [other, setOther] = useState('');
  const [whatSaved, setWhatSaved] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const now = useNow();
  const home = () => router.replace('/');

  if (step === 'thanks') {
    return (
      <Screen key={step} topBar={<TopBar mode="close" onLeave={home} />} footer={<Button title={S.thanks.button} onPress={() => setStep('howMuch')} />}>
        <View style={{ borderRadius: radius.xl, overflow: 'hidden' }}>
          <HeroArt height={168} />
        </View>
        <Title>{S.thanks.title}</Title>
        <Txt variant="bodyLarge" tone="soft">{S.thanks.body}</Txt>
      </Screen>
    );
  }

  if (step === 'howMuch') {
    const heavy = amount === 2;
    return (
      <Screen key={step} topBar={<TopBar mode="none" />}>
        <Title>{S.howMuch.question}</Title>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {S.howMuch.options.map((o, i) => (
            <Choice
              key={o}
              label={o}
              selected={amount === i}
              onPress={() => {
                if (amount === null) actions.logSlip(i);
                else if (amount !== i) actions.updateSlipAmount(i);
                setAmount(i);
              }}
            />
          ))}
        </View>
        {amount !== null && !heavy ? (
          <>
            <Reply text={S.howMuch.replyLight} />
            <Button title={S.thanks.button} onPress={() => setStep('what')} />
          </>
        ) : null}
        {heavy ? (
          <>
            <Reply tone="sos" text={fill(stripSources(S.howMuch.replyHeavy), { 'local emergency number': currentRegion().emergency })} />
            <Button title={S.howMuch.heavyButtons.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
            <Button title={S.howMuch.heavyButtons.signs} variant="sosSoft" onPress={() => router.push('/emergency')} />
            <Button title={S.howMuch.heavyButtons.next} onPress={() => setStep('what')} />
          </>
        ) : null}
      </Screen>
    );
  }

  if (step === 'what') {
    const otherCause = otherOn ? other.trim() : '';
    if (whatSaved) {
      return (
        <Screen key="saved" topBar={<TopBar mode="none" />} footer={<Button title={S.thanks.button} onPress={() => setStep('counts')} />}>
          <Reply text={S.what.reply} />
          <Card>
            {[...causes, otherCause].filter(Boolean).map((item, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
                <Icon name="check" color={c.primary} size={20} />
                <Txt style={{ flex: 1 }}>{item}</Txt>
              </View>
            ))}
          </Card>
        </Screen>
      );
    }
    const toggle = (o: string) => setCauses((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));
    return (
      <Screen
        key={step}
        topBar={<TopBar mode="none" />}
        footer={
          <Button
            title={S.what.button}
            disabled={!causes.length && !otherCause}
            onPress={() => {
              Keyboard.dismiss();
              actions.saveSlipCauses(causes, otherCause || undefined);
              setWhatSaved(true);
            }}
          />
        }
      >
        <Title>{S.what.question}</Title>
        <View style={{ gap: spacing.sm }}>
          {S.what.options.map((o) => (
            <Choice key={o} multi label={o} selected={causes.includes(o)} onPress={() => toggle(o)} />
          ))}
          <Choice multi label={S.what.other} selected={otherOn} onPress={() => setOtherOn(!otherOn)} />
          {otherOn ? <Field autoFocus placeholder={S.what.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
        </View>
      </Screen>
    );
  }

  if (step === 'counts') {
    const s = getState();
    const total = totalFreeDays(s, now);
    return (
      <Screen key={step} topBar={<TopBar mode="none" />} footer={<Button title={S.counts.button} onPress={() => setStep('help')} />}>
        <Title>{S.counts.title}</Title>
        <Card tone="tint">
          <Txt variant="label" style={{ color: c.onPrimaryTint }}>{S.counts.big1}</Txt>
          <Txt variant="heading" style={{ color: c.onPrimaryTint }}>
            {fill(S.counts.big2, { 'total free days': total })}
          </Txt>
        </Card>
        <Txt variant="bodyLarge">{S.counts.body}</Txt>
      </Screen>
    );
  }

  return (
    <Screen key={step} topBar={<TopBar mode="close" onLeave={home} />}>
      <Title>{S.help.title}</Title>
      {reply ? (
        <>
          <Reply tone="win" text={reply} />
          <Button title={after.checkIn.button} onPress={home} />
        </>
      ) : (
        <View style={{ gap: spacing.sm }}>
          <Button title={S.help.buttons.script} icon="play" onPress={() => router.replace('/script?kind=slip')} />
          <Button
            title={S.help.buttons.redo}
            variant="secondary"
            onPress={() => {
              actions.redoDays6And7();
              setReply(S.help.replyRedo);
            }}
          />
          <Txt variant="caption" tone="soft">
            {S.help.redoNote}
          </Txt>
          <Button title={S.help.buttons.coach} icon="message" variant="secondary" onPress={() => router.replace('/coach')} />
          <Button title={S.help.buttons.ok} variant="ghost" onPress={() => setReply(S.help.replyOk)} />
        </View>
      )}
    </Screen>
  );
}
