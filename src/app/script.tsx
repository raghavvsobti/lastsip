import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { ScriptPlayer } from '@/components/script-player';
import { Txt } from '@/components/text';
import { app, days, generated } from '@/content';
import { useScriptVars } from '@/hooks/use-script-vars';
import { chooseScript, SCRIPT_KINDS, type ScriptKind } from '@/services/choose-script';
import { useApp } from '@/store';
import { actions } from '@/store/actions';


/** Plays one craving script: /script?kind=main|morning|trigger|night|slip[&version=D]. */
export default function ScriptScreen() {
  const params = useLocalSearchParams<{ kind?: string; version?: string }>();
  const kind = (typeof params.kind === 'string' && Object.hasOwn(SCRIPT_KINDS, params.kind) ? params.kind : 'main') as ScriptKind;
  const vars = useScriptVars();
  const voice = useApp((s) => s.voice);
  const recordingUri = useApp((s) => s.recordingUri);
  const [ended, setEnded] = useState(false);
  const [version] = useState(() => chooseScript(kind, params.version));
  useEffect(() => actions.bumpScriptPlays(), []);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen
      topBar={<TopBar mode="close" label={kind === 'main' ? app.sos.header : undefined} onLeave={close} />}
      footer={
        <>
          {ended ? <Button title={days.VIDEO_DONE} onPress={close} /> : null}
          <Button title={app.sos.unwell} variant="sosSoft" icon="alert" onPress={() => router.push('/unwell')} />
        </>
      }
    >
      {kind === 'slip' ? (
        <Card tone="sos">
          <Txt variant="callout">{generated.slipScriptNote}</Txt>
        </Card>
      ) : null}
      {kind === 'main' ? (
        <Txt variant="label" tone="soft" accessibilityRole="header">
          {app.sos.title}
        </Txt>
      ) : null}
      <ScriptPlayer version={version} vars={vars} voice={voice} recordingUri={recordingUri} onEnd={() => setEnded(true)} />
    </Screen>
  );
}
