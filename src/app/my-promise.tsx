import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Field } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { days, personal } from '@/content';
import { PROMISE_MAX } from '@/logic/promise';
import { fill } from '@/logic/copy';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors } from '@/theme';

/** Tools "My promise": the signed text, date and signature (read only), with "Edit my slip plan". */
export default function MyPromise() {
  const c = useColors();
  const X = personal.promiseExtras;
  const promise = useApp((s) => s.promise);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(promise?.slipPlan ?? '');
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const lines = (promise?.lines ?? days.day7.promise.text).filter(Boolean);
  const fmt = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);
  return (
    <Screen topBar={<TopBar onLeave={back} />}>
      <Title>{X.tools.label}</Title>
      {promise ? (
        <>
          <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.lg }}>
            {lines.map((l, i) => (
              <Txt key={i} variant="heading" style={{ color: c.onPrimaryTint }}>
                {l}
              </Txt>
            ))}
          </Card>
          {promise.ownLine ? <Txt variant="bodyLarge">{promise.ownLine}</Txt> : null}
          <Txt variant="callout" tone="soft">
            {fill(X.signed, { date: fmt(promise.signedAt, { dateStyle: 'long' }), time: fmt(promise.signedAt, { timeStyle: 'short' }) })}
          </Txt>
          {editing ? (
            <>
              <Field label={X.tools.edit} value={text} onChangeText={setText} maxLength={PROMISE_MAX} multiline />
              <Button
                title={X.tools.save}
                disabled={!text.trim()}
                onPress={() => {
                  actions.setSlipPlan(text.trim());
                  setEditing(false);
                }}
              />
            </>
          ) : (
            <Button title={X.tools.edit} variant="secondary" onPress={() => { setText(promise.slipPlan ?? lines[3] ?? ''); setEditing(true); }} />
          )}
        </>
      ) : null}
    </Screen>
  );
}
