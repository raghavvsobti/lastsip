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
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { SourceLinks } from '@/components/copy-text';
import { SLIP_AMOUNTS, SLIP_NOW, slipLowShowsDoctorCard, slipMovesToWithdrawal, slipRedoHidden, slipRightNowReply, showsSlipRightNow, type SlipNow } from '@/logic/safety';
import { callHelpline } from '@/screens/safety/common';
import { programState, safetyFlags } from '@/store/derived';
import { totalFreeDays } from '@/logic/streak';
import { getState, setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

type Step = 'thanks' | 'howMuch' | 'rightNow' | 'feeling' | 'what' | 'counts' | 'help';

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
  const [rightNow, setRightNow] = useState<SlipNow | null>(null);
  const [moved, setMoved] = useState(false);
  const [feeling, setFeeling] = useState<number | null>(null);
  const now = useNow();
  const home = () => router.replace('/');
  const emergency = currentRegion().emergency;
  const route = useApp((st) => programState(st).route);
  const slipPlan = useApp((st) => st.promise?.slipPlan?.trim());
  const afterAmount = () => setStep(amount !== null && showsSlipRightNow(SLIP_AMOUNTS[amount]) ? 'rightNow' : 'feeling');

  if (step === 'thanks') {
    return (
      <Screen key={step} topBar={<TopBar mode="close" onLeave={home} />} footer={<Button title={S.thanks.button} onPress={() => setStep('howMuch')} />}>
        <View style={{ borderRadius: radius.xl, overflow: 'hidden' }}>
          <HeroArt height={168} />
        </View>
        <Title>{S.thanks.title}</Title>
        {S.thanks.body.map((line) => (
          <Txt key={line} variant="bodyLarge" tone="soft">{stripSources(line)}</Txt>
        ))}
        <SourceLinks tags={S.thanks.body.flatMap(sourcesOf)} />
        {slipPlan ? <Txt variant="bodyStrong">{fill(S.thanks.planLine, { 'slip plan': slipPlan })}</Txt> : null}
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
            <Button title={S.thanks.button} onPress={afterAmount} />
          </>
        ) : null}
        {heavy ? (
          <>
            <Reply tone="sos" text={stripSources(S.howMuch.replyHeavy)} />
            <Button title={S.howMuch.heavyButtons.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
            <Button title={S.howMuch.heavyButtons.signs} variant="sosSoft" onPress={() => router.push('/emergency')} />
            <Button title={S.howMuch.heavyButtons.next} onPress={afterAmount} />
          </>
        ) : null}
      </Screen>
    );
  }

  if (step === 'rightNow') {
    const R = S.rightNow;
    const amt = SLIP_AMOUNTS[amount ?? 1];
    const kind = rightNow ? slipRightNowReply(amt, rightNow, moved) : null;
    const next = () => setStep('feeling');
    return (
      <Screen key={step} topBar={<TopBar mode="none" />}>
        <Title>{R.title}</Title>
        <Txt variant="bodyLarge">{R.question}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {R.options.map((o, i) => (
            <Choice
              key={o}
              label={o}
              selected={rightNow === SLIP_NOW[i]}
              onPress={() => {
                const n = SLIP_NOW[i];
                const flags = safetyFlags(getState()) ?? { midMostDays: false, heavyMostDays: false, bingeHeavy: false };
                const m = slipMovesToWithdrawal({ amount: amt, now: n, route: route ?? 'safe', day0: flags });
                actions.setSlipRightNow(n, m);
                setRightNow(n);
                setMoved(m);
              }}
            />
          ))}
        </View>
        {kind === 'watch' ? (
          <>
            <Reply tone="sos" text={fill(R.replyWatch, { 'local emergency number': emergency })} />
            <Button title={R.watchButtons.signs} variant="sosSoft" onPress={() => router.push('/emergency')} />
            <Button title={R.watchButtons.next} onPress={next} />
          </>
        ) : kind === 'good' || kind === 'some' ? (
          <>
            <Reply text={kind === 'good' ? R.replyGood : R.replySome} />
            <Button title={S.thanks.button} onPress={next} />
          </>
        ) : kind === 'doctor' ? (
          <>
            <Reply tone="sos" text={R.replyDoctor} />
            <Button title={R.doctorButtons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
            <Button title={R.doctorButtons.helpline} icon="phone" variant="secondary" onPress={callHelpline} />
            <Button title={R.doctorButtons.signs} variant="sosSoft" onPress={() => router.push('/emergency')} />
            <Button title={R.doctorButtons.next} onPress={next} />
          </>
        ) : kind === 'safe' ? (
          <>
            <Reply text={R.replySafe} />
            <Button title={R.safeButtons.redo} variant="secondary" onPress={() => { actions.redoDays6And7(); setReply(S.help.replyRedo); }} />
            <Button title={R.safeButtons.next} onPress={next} />
          </>
        ) : null}
      </Screen>
    );
  }

  if (step === 'feeling') {
    const F = S.feeling;
    return (
      <Screen key={step} topBar={<TopBar mode="none" />}>
        <Title>{F.title}</Title>
        <Txt variant="bodyLarge">{F.question}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {F.options.map((o, i) => (
            <Choice
              key={o}
              label={o}
              selected={feeling === i}
              onPress={() => {
                setFeeling(i);
                const f = (['okay', 'low', 'crisis'] as const)[i];
                actions.setSlipFeeling(f);
                // Stop the slip flow at the crisis card; Home offers to resume at Slip 3.
                if (f === 'crisis') router.replace('/crisis?from=slip');
                else if (f === 'low' && slipLowShowsDoctorCard(getState().slipLowAt, Date.now())) router.push('/doctor-card');
              }}
            />
          ))}
        </View>
        {feeling === 0 ? (
          <>
            <Reply text={F.replyOkay} />
            <Button title={S.thanks.button} onPress={() => setStep('what')} />
          </>
        ) : feeling === 1 ? (
          <>
            <Reply text={stripSources(F.replyLow)} />
            <Button title={F.lowButtons.coach} icon="message" variant="secondary" onPress={() => router.push('/coach')} />
            <Button title={F.lowButtons.next} onPress={() => setStep('what')} />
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
              if (causes.includes(S.what.oneThought)) setState({ slipOneThought: true });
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
    // Never show "Days free: 0" in the slip flow. Slip 4b (the plan button) is engineer E's.
    return (
      <Screen key={step} topBar={<TopBar mode="none" />} footer={<Button title={S.counts.buttons.next} onPress={() => setStep('help')} />}>
        <Title>{S.counts.title}</Title>
        <Card tone="tint">
          <Txt variant="bigNumber" style={{ color: c.onPrimaryTint }}>{String(total)}</Txt>
          <Txt variant="label" style={{ color: c.onPrimaryTint }}>{S.counts.label}</Txt>
          <Txt variant="callout" style={{ color: c.onPrimaryTint }}>{S.counts.small}</Txt>
        </Card>
        {(total < 3 ? [S.counts.bodyShort] : S.counts.body).map((line) => (
          <Txt key={line} variant="bodyLarge">{fill(line, { 'total free days': total })}</Txt>
        ))}
      </Screen>
    );
  }

  const st = getState();
  const redoHidden = slipRedoHidden({
    slips: st.slips.map((x) => ({ at: x.at, amount: SLIP_AMOUNTS[x.amount] ?? 'oneTwo' })),
    s4: st.safety?.answers.s4,
    s5: st.safety?.answers.s5,
  });
  const withdrawal = route === 'withdrawal';
  const H = S.help;
  return (
    <Screen key={step} topBar={<TopBar mode="close" onLeave={home} />}>
      <Title>{H.title}</Title>
      {reply ? (
        <>
          <Reply tone="win" text={fill(reply, { 'total free days': totalFreeDays(st, now) })} />
          <Button title={after.checkIn.button} onPress={home} />
        </>
      ) : (
        <View style={{ gap: spacing.sm }}>
          {redoHidden ? <Txt variant="bodyStrong">{H.repeatHeavyLine}</Txt> : withdrawal ? <Txt variant="bodyStrong">{H.withdrawalLine}</Txt> : null}
          <Button title={H.buttons.script} icon="play" onPress={() => router.replace('/script?kind=slip')} />
          <Button title={H.buttons.trace} variant="secondary" onPress={() => router.replace('/ongoing/decision-chain')} />
          {st.slipOneThought ? <Button title={H.buttons.thought} variant="secondary" onPress={() => router.replace('/ongoing/thought-check')} /> : null}
          {redoHidden ? (
            <Button title={H.buttons.doctor} variant="secondary" onPress={() => router.push('/doctor-summary')} />
          ) : (
            <>
              <Button
                title={H.buttons.redo}
                variant="secondary"
                onPress={() => {
                  actions.redoDays6And7();
                  setReply(H.replyRedo);
                }}
              />
              <Txt variant="caption" tone="soft">
                {H.redoNote}
              </Txt>
            </>
          )}
          <Button title={H.buttons.coach} icon="message" variant="secondary" onPress={() => { setReply(H.replyCoach); router.push('/coach'); }} />
          <Button title={H.buttons.ok} variant="ghost" onPress={() => setReply(H.replyOk)} />
        </View>
      )}
    </Screen>
  );
}
