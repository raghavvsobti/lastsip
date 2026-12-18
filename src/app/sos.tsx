import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { ScriptPlayer } from '@/components/script-player';
import { Title, Txt } from '@/components/text';
import { app, exercises, exercisesE, later } from '@/content';
import { useScriptVars } from '@/hooks/use-script-vars';
import { fill } from '@/logic/copy';
import { programDayNumber, topThree } from '@/logic/exercises';
import { DAY } from '@/logic/time';
import { call } from '@/services/calls';
import { chooseScript } from '@/services/choose-script';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { Lines } from '@/screens/exercises/common';
import { BreathingTool } from '@/screens/lesson/day-steps';
import { spacing } from '@/theme';

type Stage = 'script' | 'feel' | 'better' | 'breathe' | 'feelAgain' | 'talk';

/**
 * SOS: the main craving script plays first, then "How do you feel now?".
 * "Still strong" starts 5-5-5 breathing (never at the same time as the script).
 * "Still strong" again shows "Talk to someone now".
 * "I feel unwell" is always at the bottom.
 */
export default function Sos() {
  const params = useLocalSearchParams<{ stage?: string }>();
  // Urge surfing opens "Talk to someone now" directly after a strong second rating.
  const [stage, setStage] = useState<Stage>(params.stage === 'talk' ? 'talk' : 'script');
  const trigger1 = useApp((s) => topThree(s.triggerMap)[0]);
  const plan1 = useApp((s) => (trigger1 ? s.plans.find((p) => p.kind === 'trigger' && p.triggerId === trigger1.id)?.thenText : undefined));
  const [shownAt] = useState(() => Date.now());
  const truer = useApp((s) => {
    const t = s.thoughts[s.thoughts.length - 1];
    return t && t.truer && shownAt - t.at < 7 * DAY ? t.truer : undefined;
  });
  const valuesLine = useApp((s) => {
    const v = s.values[0];
    return v && shownAt - Math.max(...s.values.map((x) => x.at)) < 7 * DAY ? fill(exercisesE.valuesCheck.sosLine, { 'value 1': v.value, 'action 1': v.action }) : undefined;
  });
  // Day 15 to Day 90, the first SOS tap after 7 days with no SOS use.
  const [quietPatch] = useState(() => {
    const s = getState();
    const day7 = s.program.completedAt[7];
    const pd = day7 !== undefined ? programDayNumber(day7, Date.now()) : 0;
    return pd >= 15 && pd <= 90 && s.lastSosAt !== undefined && Date.now() - s.lastSosAt >= 7 * DAY;
  });
  const kitSaved = useApp((s) => s.bigDayKit !== undefined);
  useEffect(() => actions.noteSosOpened(), []);
  const support = useApp((s) => (s.plan24?.addSupportToSos && s.plan24.supportName ? s.plan24.supportName : undefined));
  const [run, setRun] = useState(0);
  const vars = useScriptVars();
  const voice = useApp((s) => s.voice);
  const recordingUri = useApp((s) => s.recordingUri);
  const contact = useApp((s) => s.contact);
  const [version, setVersion] = useState(() => chooseScript('main'));
  useEffect(() => actions.bumpScriptPlays(), [run]);
  const S = app.sos;
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen
      key={stage}
      topBar={<TopBar mode="close" label={S.header} onLeave={close} />}
      footer={<Button title={S.unwell} variant="sosSoft" icon="alert" onPress={() => router.push('/unwell')} />}
    >
      {stage === 'script' ? (
        <>
          <Txt variant="label" tone="primary" accessibilityRole="header">
            {S.title}
          </Txt>
          {/* One line only, first match: the truer thought (7 days after Thought check), else the values line (7 days after O10), else the top trigger. */}
          <Lines lines={[quietPatch ? later.sosE.bigWave : null, truer ? fill(exercises.thoughtCheck.sosLine, { 'truer thought': truer }) : valuesLine ?? (trigger1 ? fill(exercises.triggerMap.sosLine, { 'trigger 1': trigger1.label }) : null)]} />
          <ScriptPlayer key={run} version={version} vars={vars} voice={voice} recordingUri={recordingUri} onEnd={() => setStage('feel')} />
          {kitSaved ? <Button title={later.sosE.kitLink} variant="ghost" onPress={() => router.push('/monthly/m8')} /> : null}
        </>
      ) : null}

      {stage === 'feel' || stage === 'feelAgain' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{S.question}</Title>
          <Button title={S.better} icon="check" onPress={() => setStage('better')} />
          <Button title={S.stillStrong} icon={stage === 'feel' ? 'wind' : 'message'} variant="secondary" onPress={() => setStage(stage === 'feel' ? 'breathe' : 'talk')} />
          <Button title={exercises.urgeSurf.sosOption} icon="wind" variant="ghost" onPress={() => router.push('/ongoing/urge-surf')} />
        </View>
      ) : null}

      {stage === 'better' ? (
        <View style={{ gap: spacing.md }}>
          <Reply tone="win" text={S.afterBetter} />
          <Button title={S.close} onPress={close} />
        </View>
      ) : null}

      {stage === 'breathe' ? (
        <View style={{ gap: spacing.md }}>
          {trigger1 && plan1 ? <Lines lines={[fill(exercises.plans.sosPlan, { 'trigger 1': trigger1.label, 'trigger plan 1': plan1 })]} /> : null}
          <Title>{S.afterStrong}</Title>
          <BreathingTool showIntro={false} onDone={() => setStage('feelAgain')} />
        </View>
      ) : null}

      {stage === 'talk' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{S.talk.title}</Title>
          <Txt variant="bodyLarge">{S.talk.body}</Txt>
          {/* Hide any button whose person is not set. Buddy matching has no backend yet, so "Text my buddy" stays hidden. */}
          <Button title={S.talk.coach} icon="message" variant="secondary" onPress={() => router.push('/coach')} />
          {/* Opens the phone's own messages app with no text and no number: the user picks the contact. */}
          {support ? <Button title={fill(exercises.plan24.sosMessage, { 'support name': support })} icon="message" variant="secondary" onPress={() => void Linking.openURL('sms:').catch(() => undefined)} /> : null}
          {contact ? (
            <Button title={fill(S.talk.contact, { 'contact name': contact.name })} icon="phone" onPress={() => void call(contact.phone)} />
          ) : null}
          {/* With no personal contact set, offer the script again and the clinic list. */}
          {!contact ? (
            <>
              <Button
                icon="play"
                title={S.talk.again}
                variant="secondary"
                onPress={() => {
                  setVersion(chooseScript('main'));
                  setRun((r) => r + 1);
                  setStage('script');
                }}
              />
              <Button title={S.talk.clinic} variant="ghost" onPress={() => router.push('/clinics')} />
            </>
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}
