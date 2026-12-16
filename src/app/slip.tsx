import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Choice, Field, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { after } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill, stripSources } from '@/logic/copy';
import { totalFreeDays } from '@/logic/streak';
import { getState } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors } from '@/theme';

type Step = 'thanks' | 'howMuch' | 'what' | 'counts' | 'help';

/** Slip flow: no harsh reset. Free days so far stay counted; the counter restarts. */
export default function Slip() {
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
      <Screen topBar={<TopBar mode="close" onLeave={home} />} footer={<Button title={S.thanks.button} onPress={() => setStep('howMuch')} />}>
        <Title>{S.thanks.title}</Title>
        <Txt variant="bodyLarge">{S.thanks.body}</Txt>
      </Screen>
    );
  }

  if (step === 'howMuch') {
    const heavy = amount === 2;
    return (
      <Screen topBar={<TopBar mode="none" />}>
        <Title>{S.howMuch.question}</Title>
        {S.howMuch.options.map((o, i) => (
          <Choice
            key={o}
            label={o}
            selected={amount === i}
            onPress={() => {
              if (amount === null) actions.logSlip(i);
              setAmount(i);
            }}
          />
        ))}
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
    const toggle = (o: string) => setCauses((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));
    return (
      <Screen topBar={<TopBar mode="none" />}>
        <Title>{S.what.question}</Title>
        {S.what.options.map((o) => (
          <Choice key={o} multi label={o} selected={causes.includes(o)} onPress={() => toggle(o)} />
        ))}
        <Choice multi label={S.what.other} selected={otherOn} onPress={() => setOtherOn(!otherOn)} />
        {otherOn ? <Field placeholder={S.what.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
        {whatSaved ? (
          <>
            <Reply text={S.what.reply} />
            <Button title={S.thanks.button} onPress={() => setStep('counts')} />
          </>
        ) : (
          <Button
            title={S.what.button}
            disabled={!causes.length && !other.trim()}
            onPress={() => {
              actions.saveSlipCauses(causes, otherOn && other.trim() ? other.trim() : undefined);
              setWhatSaved(true);
            }}
          />
        )}
      </Screen>
    );
  }

  if (step === 'counts') {
    const s = getState();
    const total = totalFreeDays(s, now);
    return (
      <Screen topBar={<TopBar mode="none" />} footer={<Button title={S.counts.button} onPress={() => setStep('help')} />}>
        <Title>{S.counts.title}</Title>
        <Txt variant="display" style={{ color: c.primary }}>
          {S.counts.big1}
        </Txt>
        <Txt variant="heading">{fill(S.counts.big2, { 'total free days': total })}</Txt>
        <Txt variant="bodyLarge">{S.counts.body}</Txt>
      </Screen>
    );
  }

  return (
    <Screen topBar={<TopBar mode="close" onLeave={home} />}>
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
