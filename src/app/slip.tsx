import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, Linking, Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { env } from '@/config/env';
import { Card } from '@/components/card';
import { Choice, Chips, Field, Reply, Tick } from '@/components/controls';
import { Checklist } from '@/components/exercise-controls';
import { HeroArt } from '@/components/hero-art';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { after, exercises, later } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { SourceLinks } from '@/components/copy-text';
import { SLIP_AMOUNTS, SLIP_NOW, slipLowShowsDoctorCard, slipMovesToWithdrawal, slipRedoHidden, slipRightNowReply, showsSlipRightNow, type SlipNow } from '@/logic/safety';
import { callHelpline } from '@/screens/safety/common';
import { programState, safetyFlags } from '@/store/derived';
import { totalFreeDays } from '@/logic/streak';
import { KIND_WORDS_MAX, slipDoctorMessageShown, slipPlanLine, slipProblemText, slipThoughtChips } from '@/logic/slip';
import { mentionsSelfHarm, myPlanFromEvening } from '@/logic/exercises';
import { getState, setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

type Step = 'thanks' | 'howMuch' | 'rightNow' | 'feeling' | 'what' | 'kind' | 'kindRead' | 'counts' | 'plan' | 'help';

/** Slip flow: no harsh reset. Free days so far stay counted; the counter restarts. */
export default function Slip() {
  const { radius } = useTypography();
  const S = after.slip;
  const c = useColors();
  const params = useLocalSearchParams<{ step?: string }>();
  // "?step=what" resumes at Slip 3 (Home card), "?step=plan" opens Slip 4b (Sam's story button).
  const [step, setStep] = useState<Step>(params.step === 'what' ? 'what' : params.step === 'plan' ? 'plan' : 'thanks');
  useEffect(() => {
    if (params.step === 'what') actions.setSlipResume(undefined);
    else if (!params.step) actions.setSlipLastAt();
  }, [params.step]);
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
  const [kindRead, setKindRead] = useState(false);
  const [thoughtPick, setThoughtPick] = useState<string | null>(null);
  const [problemOn, setProblemOn] = useState(false);
  const [kind, setKind] = useState('');
  const savedThoughts = useApp((st) => st.thoughts);
  const savedProblems = useApp((st) => st.problems);
  const thoughtChips = slipThoughtChips(savedThoughts);
  const problem = slipProblemText(savedProblems);
  const skip = (to: Step) => (
    <Pressable onPress={() => setStep(to)} accessibilityRole="link" hitSlop={8} style={{ minHeight: 48, justifyContent: 'center' }}>
      <Txt variant="label" tone="primary">{later.skipLink}</Txt>
    </Pressable>
  );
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
            <Button title={R.watchButtons.signs} variant="sosSoft" onPress={() => { actions.setSlipResume(Date.now()); router.push('/emergency'); }} />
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
            <Button title={R.safeButtons.redo} variant="secondary" onPress={() => { actions.redoDays6And7(); setReply(S.help.replyRedo); router.push('/lesson/6'); }} />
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
                if (f === 'crisis') { actions.setSlipResume(Date.now()); router.replace('/crisis?from=slip'); }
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
        <Screen key="saved" topBar={<TopBar mode="none" right={skip('kind')} />} footer={<Button title={S.thanks.button} onPress={() => setStep('kind')} />}>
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
        topBar={<TopBar mode="none" right={skip('kind')} />}
        footer={
          <Button
            title={S.what.button}
            disabled={!causes.length && !otherCause}
            onPress={() => {
              Keyboard.dismiss();
              actions.saveSlipCauses(causes, otherCause || undefined);
              if (causes.includes(S.what.oneThought)) setState({ slipOneThought: true });
              // "Did one of these thoughts show up?" and the problem row add to the saved triggers too.
              const extra = [thoughtPick && thoughtPick !== later.slip3.thoughtNone ? thoughtPick : null, problemOn && problem ? fill(later.slip3.problemRow, { problem }) : null].filter(Boolean) as string[];
              if (extra.length) actions.saveSlipCauses([...causes, ...extra], otherCause || undefined);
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
        {thoughtChips.length ? (
          <View style={{ gap: spacing.sm }}>
            <Txt variant="bodyStrong">{later.slip3.thoughtQuestion}</Txt>
            <Chips options={[...thoughtChips, later.slip3.thoughtNone]} selected={thoughtPick ? [thoughtPick] : []} onToggle={(o) => setThoughtPick(thoughtPick === o ? null : o)} />
          </View>
        ) : null}
        {problem ? <Choice multi label={fill(later.slip3.problemRow, { problem })} selected={problemOn} onPress={() => setProblemOn(!problemOn)} /> : null}
      </Screen>
    );
  }

  if (step === 'kind') {
    const K = later.slip3b;
    const total = totalFreeDays(getState(), now);
    return (
      <Screen
        key={step}
        topBar={<TopBar mode="none" right={skip('counts')} />}
        footer={
          <Button
            title={K.button}
            disabled={!kind.trim()}
            onPress={() => {
              Keyboard.dismiss();
              // Any word from the coach chat self-harm list opens the crisis card before the second screen.
              if (mentionsSelfHarm(kind)) {
                actions.setSlipResume(Date.now());
                router.replace('/crisis?from=slip');
                return;
              }
              actions.saveKindWords(kind);
              setStep('kindRead');
            }}
          />
        }
      >
        <Title>{K.title}</Title>
        <Txt variant="bodyLarge">{fill(K.body, { 'total free days': total })}</Txt>
        <Field label={K.title} placeholder={K.placeholder} value={kind} onChangeText={setKind} multiline maxLength={KIND_WORDS_MAX} />
        <Chips options={K.examples.map((x) => fill(x, { 'total free days': total }))} selected={[]} onToggle={(o) => setKind(o)} />
      </Screen>
    );
  }

  if (step === 'kindRead') {
    const K = later.slip3b;
    const read = kindRead;
    return (
      <Screen
        key={step}
        topBar={<TopBar mode="none" right={skip('counts')} />}
        footer={<Button title={read ? S.thanks.button : K.second.button} onPress={() => (read ? setStep('counts') : setKindRead(true))} />}
      >
        <Title>{K.second.title}</Title>
        <Txt variant="bodyLarge">{K.second.body}</Txt>
        <Card tone="tint">
          <Txt variant="title">{kind.trim()}</Txt>
        </Card>
        {read ? <Reply tone="win" text={K.reply} /> : null}
      </Screen>
    );
  }

  if (step === 'counts') {
    const s = getState();
    const total = totalFreeDays(s, now);
    // Never show "Days free: 0" in the slip flow: Slip 4 leads with the total free days.
    return (
      <Screen
        key={step}
        topBar={<TopBar mode="none" right={skip('help')} />}
        footer={
          <>
            <Button title={S.counts.buttons.plan} onPress={() => setStep('plan')} />
            <Button title={S.counts.buttons.next} variant="secondary" onPress={() => setStep('help')} />
          </>
        }
      >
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

  if (step === 'plan') {
    return (
      <Screen key={step} topBar={<TopBar mode="none" right={skip('help')} />}>
        <SlipPlan24 doctorFirst={slipDoctorMessageShown(amount ?? undefined, null) || moved || route === 'withdrawal'} onDone={() => setStep('help')} />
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
  const o11 = slipPlanLine(st.relapsePlan, later.slip5.oneLine);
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
          {o11 ? <Txt variant="bodyStrong">{o11}</Txt> : null}
          {redoHidden ? <Txt variant="bodyStrong">{H.repeatHeavyLine}</Txt> : withdrawal ? <Txt variant="bodyStrong">{H.withdrawalLine}</Txt> : null}
          <Button title={H.buttons.script} icon="play" onPress={() => router.replace('/script?kind=slip')} />
          <Button title={H.buttons.trace} variant="secondary" onPress={() => router.replace('/ongoing/decision-chain')} />
          {st.slipOneThought ? <Button title={H.buttons.thought} variant="secondary" onPress={() => router.replace('/ongoing/thought-check')} /> : null}
          <Button title={later.slip5.samButton} icon="play" variant="secondary" onPress={() => router.push('/sam?from=slip')} />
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
                  router.push('/lesson/6');
                }}
              />
              <Txt variant="caption" tone="soft">
                {H.redoNote}
              </Txt>
            </>
          )}
          <Button title={H.buttons.coach} icon="message" variant="secondary" onPress={() => { if (!env.playBuild) setReply(H.replyCoach); router.push('/coach'); }} />
          <Button title={H.buttons.ok} variant="ghost" onPress={() => setReply(H.replyOk)} />
        </View>
      )}
    </Screen>
  );
}

/** Slip 4b: the slip version of the 7.7b plan, on one scrolling screen. Saved as `slipPlan24`. */
function SlipPlan24({ doctorFirst, onDone }: { doctorFirst: boolean; onDone: () => void }) {
  const Q = later.slip4b;
  const s = useApp((x) => x);
  const c = useColors();
  const emergency = currentRegion().emergency;
  const [name, setName] = useState(s.plan24?.supportName ?? s.supportPerson?.name ?? '');
  const [message, setMessage] = useState(false);
  const [cleared, setCleared] = useState<string[]>([]);
  const [otherOn, setOtherOn] = useState(false);
  const [otherText, setOtherText] = useState('');
  const [bodyTicks, setBodyTicks] = useState<string[]>([]);
  const [morning, setMorning] = useState('');
  const [saved, setSaved] = useState(false);
  const activity = myPlanFromEvening(s.evening) ?? s.eveningPlan;
  const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const label = (t: string) => <Txt variant="label" tone="primary">{t}</Txt>;
  const supportName = name.trim() || exercises.supportCircle.fallbackName;
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{Q.title}</Title>
      {doctorFirst ? <Reply tone="sos" text={Q.doctorFirst} /> : null}
      <Txt variant="bodyLarge">{Q.body}</Txt>
      {label(Q.tellLabel)}
      <Field value={name} onChangeText={setName} maxLength={40} accessibilityLabel={Q.tellLabel} autoComplete="off" />
      <Tick label={fill(Q.tick, { 'support name': supportName })} checked={message} onChange={setMessage} />
      {label(Q.clearLabel)}
      <Checklist items={Q.clearItems} checked={cleared} onToggle={(o) => setCleared(toggle(cleared, o))} />
      <Choice multi label={Q.clearOther} selected={otherOn} onPress={() => setOtherOn(!otherOn)} />
      {otherOn ? <Field value={otherText} onChangeText={setOtherText} maxLength={80} accessibilityLabel={Q.clearOther} /> : null}
      <Txt variant="callout" tone="soft">{Q.clearLine}</Txt>
      {label(Q.bodyLabel)}
      <Checklist items={Q.bodyItems} checked={bodyTicks} onToggle={(o) => setBodyTicks(toggle(bodyTicks, o))} />
      {activity && s.numbers?.drinkingTime ? (
        <>
          {label(Q.hardHourLabel)}
          <Txt variant="bodyStrong">{fill(Q.hardHourLine, { 'usual drinking time': s.numbers.drinkingTime, 'my plan': activity })}</Txt>
          <Button title={Q.change} variant="secondary" size="md" onPress={() => router.push('/evening-plan')} />
        </>
      ) : null}
      {label(Q.morningLabel)}
      <Field label={Q.morningField} placeholder={Q.morningPlaceholder} value={morning} onChangeText={setMorning} maxLength={120} />
      {label(Q.unwellLabel)}
      <Card tone="sos">
        <Txt variant="body" style={{ color: c.onSosSoft }}>{fill(Q.unwellLine, { 'local emergency number': emergency })}</Txt>
      </Card>
      {saved ? (
        <>
          <Reply tone="win" text={Q.reply} />
          <Button title={after.slip.thanks.button} onPress={onDone} />
        </>
      ) : (
        <Button
          title={Q.button}
          onPress={() => {
            const slipId = String(getState().slipLastAt ?? Date.now());
            actions.saveSlipPlan24({
              supportName: name.trim(),
              addSupportToSos: false,
              cleared: [...cleared, ...(otherOn && otherText.trim() ? [otherText.trim()] : [])],
              body: bodyTicks,
              morningThing: morning.trim(),
              knowsUnwellButton: true,
              savedAt: Date.now(),
              slipId,
            });
            // Opens the phone's message app with no text filled in.
            if (message) void Linking.openURL('sms:').catch(() => undefined);
            setSaved(true);
          }}
        />
      )}
    </View>
  );
}
