import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, View } from 'react-native';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { ScriptPlayer } from '@/components/script-player';
import { Title, Txt } from '@/components/text';
import { app } from '@/content';
import { useScriptVars } from '@/hooks/use-script-vars';
import { fill } from '@/logic/copy';
import { chooseScript } from '@/services/choose-script';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { BreathingTool } from '@/screens/lesson/day-steps';
import { Art } from '@/illustrations';
import { spacing, useColors } from '@/theme';

type Stage = 'script' | 'feel' | 'better' | 'breathe' | 'feelAgain' | 'talk';

/**
 * SOS: the main craving script plays first, then "How do you feel now?".
 * "Still strong" starts 5-5-5 breathing (never at the same time as the script).
 * "Still strong" again shows "Talk to someone now".
 * "I feel unwell" is always at the bottom.
 */
export default function Sos() {
  const [stage, setStage] = useState<Stage>('script');
  const [run, setRun] = useState(0);
  const vars = useScriptVars();
  const voice = useApp((s) => s.voice);
  const recordingUri = useApp((s) => s.recordingUri);
  const contact = useApp((s) => s.contact);
  const [version, setVersion] = useState(() => chooseScript('main'));
  useEffect(() => actions.bumpScriptPlays(), [run]);
  const S = app.sos;
  const c = useColors();
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      {/* Calm water at the bottom of the screen (canvas art), behind everything. */}
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, opacity: 0.9 }}>
        <Art name="sos" />
      </View>
    <Screen
      background="transparent"
      topBar={<TopBar mode="close" label={S.header} onLeave={close} />}
      footer={<Button title={S.unwell} variant="sosSoft" icon="alert" onPress={() => router.push('/unwell')} />}
    >
      {stage === 'script' ? (
        <>
          <Txt variant="label" tone="soft" accessibilityRole="header">
            {S.title}
          </Txt>
          <ScriptPlayer key={run} version={version} vars={vars} voice={voice} recordingUri={recordingUri} onEnd={() => setStage('feel')} />
        </>
      ) : null}

      {stage === 'feel' || stage === 'feelAgain' ? (
        <View style={{ gap: spacing.md }}>
          <Title>{S.question}</Title>
          <Button title={S.better} onPress={() => setStage('better')} />
          <Button title={S.stillStrong} variant="secondary" onPress={() => setStage(stage === 'feel' ? 'breathe' : 'talk')} />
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
          {contact ? (
            <Button title={fill(S.talk.contact, { 'contact name': contact.name })} icon="phone" onPress={() => void Linking.openURL(`tel:${contact.phone.replace(/[^\d+]/g, '')}`)} />
          ) : null}
          {/* With no personal contact set, offer the script again and the clinic list. */}
          {!contact ? (
            <>
              <Button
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
    </View>
  );
}
