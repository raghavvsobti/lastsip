import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs } from '@/components/copy-text';
import { Choice, Field, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { later, personal } from '@/content';
import { fill, stripSources } from '@/logic/copy';
import { asksSuicide, drinkingAnswers, drinkingReply, drinkingScore, earlierCheck, moodScores, opensSlipFlow, resultsColumns, showsDoctorLine, showsMoodLine } from '@/logic/day28';
import { bpLevel, formatBp } from '@/logic/health';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { getState, useApp } from '@/store';
import { derive } from '@/store/derived';
import { eActions } from '@/store/e-actions';
import { spacing } from '@/theme';

type Phase = 'intro' | 'mood' | 'more' | 'drinking' | 'results' | 'body';

const numberOf = (t: string) => {
  const n = Number(t.replace(',', '.').trim());
  return t.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null;
};

/** The Day 28 check (and Day 84 with `?kind=84`): mood, worry, drinking, side by side with Day 0. */
export default function Day28Check() {
  const params = useLocalSearchParams<{ kind?: string }>();
  const kind: 28 | 84 = params.kind === '84' ? 84 : 28;
  const D = later.day28;
  const now = useNow();
  const d = useApp((s) => derive(s, now));
  const [phase, setPhase] = useState<Phase>('intro');
  const [q, setQ] = useState(0);
  const [mood, setMood] = useState<number[]>([]);
  const [suicide, setSuicide] = useState<'yes' | 'no' | 'rather' | null>(null);
  const [dq, setDq] = useState(0);
  const [drink, setDrink] = useState<(number | undefined)[]>([]);
  const [top, setTop] = useState('');
  const [bottom, setBottom] = useState('');
  const [ggt, setGgt] = useState('');
  const [bodyReply, setBodyReply] = useState<'lower' | 'other' | null>(null);

  const finish = () => router.replace('/ongoing/look-back');
  const wrap = (children: React.ReactNode, footer?: React.ReactNode) => (
    <Screen stepLayout topBar={<TopBar />}>
      <StepLayout footer={footer}>{children}</StepLayout>
    </Screen>
  );
  const title = kind === 28 ? D.intro.title28 : D.intro.title84;

  if (phase === 'intro') {
    return wrap(
      <>
        <Title>{title}</Title>
        <Paragraphs lines={[D.intro.body]} />
      </>,
      <>
        <Button title={D.intro.button} onPress={() => setPhase('mood')} />
      </>,
    );
  }

  if (phase === 'mood') {
    const pick = mood[q];
    const last = q === D.mood.questions.length - 1;
    return wrap(
      <View key={q} style={{ gap: spacing.md }}>
        {q === 0 ? <Txt variant="callout" tone="soft">{D.mood.intro}</Txt> : null}
        <Txt variant="callout" tone="soft">{`${q + 1} / ${D.mood.questions.length}`}</Txt>
        <Title>{D.mood.questions[q]}</Title>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {D.mood.options.map((o, i) => (
            <Choice key={o} label={o} selected={pick === i} onPress={() => setMood((m) => Object.assign([...m], { [q]: i }))} />
          ))}
        </View>
        <Button title={D.mood.crisisLink} variant="ghost" icon="phone" onPress={() => router.push('/crisis?from=check')} />
      </View>,
      <Button
        title={D.results.next}
        disabled={pick === undefined}
        onPress={() => {
          if (q === 1 && asksSuicide(mood)) {
            setPhase('more');
            return;
          }
          if (last) setPhase('drinking');
          else setQ(q + 1);
        }}
      />,
    );
  }

  if (phase === 'more') {
    const M = D.mood.more;
    const go = () => {
      setQ(2);
      setPhase('mood');
    };
    return wrap(
      <>
        <Title>{M.title}</Title>
        <Txt variant="bodyLarge">{M.body}</Txt>
        <Txt variant="bodyStrong">{M.question}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {(['yes', 'no', 'rather'] as const).map((k, i) => (
            <Choice
              key={k}
              label={M.options[i]}
              selected={suicide === k}
              onPress={() => {
                setSuicide(k);
                if (k === 'yes') router.push('/crisis?from=check');
              }}
            />
          ))}
        </View>
        {suicide === 'no' ? <Reply text={M.replyNo} /> : null}
        {suicide === 'rather' ? <Reply text={M.replyRather} /> : null}
      </>,
      suicide === 'rather' ? (
        <>
          <Button title={M.ratherButtons[0]} variant="secondary" onPress={() => router.push('/crisis?from=check')} />
          <Button title={M.ratherButtons[1]} onPress={go} />
        </>
      ) : suicide ? (
        <Button title={D.results.next} onPress={go} />
      ) : undefined,
    );
  }

  if (phase === 'drinking') {
    const DR = D.drinking;
    const qs = [DR.q5, DR.q6, DR.q7];
    // Q5 Never skips Q6 and Q7.
    const cur = qs[dq];
    const pick = drink[dq];
    const lastQ = dq === 2 || (dq === 0 && drink[0] === 0);
    return wrap(
      <View key={dq} style={{ gap: spacing.md }}>
        {dq === 0 ? <Txt variant="callout" tone="soft">{DR.intro}</Txt> : null}
        <Title>{cur.text}</Title>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {cur.options.map((o, i) => (
            <Choice key={o} label={o} selected={pick === i} onPress={() => setDrink((m) => Object.assign([...m], { [dq]: i }))} />
          ))}
        </View>
      </View>,
      <Button
        title={lastQ ? DR.button : D.results.next}
        disabled={pick === undefined}
        onPress={() => {
          if (lastQ) {
            const a = drinkingAnswers(drink[0] ?? 0, drink[1] ?? null, drink[2] ?? null);
            const m = moodScores(mood);
            eActions.saveCheck({ kind, phq2: m.phq2, gad2: m.gad2, auditC: drinkingScore(a), suicide: suicide ?? undefined });
            haptics.success();
            setPhase('results');
          } else setDq(dq + 1);
        }}
      />,
    );
  }

  if (phase === 'results') {
    const R = D.results;
    const s = getState();
    const a = drinkingAnswers(drink[0] ?? 0, drink[1] ?? null, drink[2] ?? null);
    const m = moodScores(mood);
    const today = { audit: drinkingScore(a), ...m };
    const earlier = kind === 84 ? earlierCheck(s.recheck.slice(0, -1)) : undefined;
    const cols = resultsColumns({ kind, day0: { audit: s.audit?.score, phq2: s.mood?.phq2, gad2: s.mood?.gad2 }, day28: earlier, today, notAsked: R.notAsked });
    const rows = [cols.audit, cols.phq2, cols.gad2];
    const moodLine = showsMoodLine(m.phq2, m.gad2);
    const reply = drinkingReply(today.audit);
    const vars = { 'audit day 0': s.audit?.score ?? R.notAsked, 'audit day 28': today.audit, 'day X': d.daysFree, 'money saved': d.savedText };
    const doctor = showsDoctorLine(m.phq2, m.gad2, Boolean(s.checkDoctorShown));
    const next = () => {
      if (opensSlipFlow(drink[0] ?? 0, drink[2] ?? null)) router.push('/slip');
      if (kind === 28) setPhase('body');
      else finish();
    };
    return wrap(
      <>
        <Title>{R.title}</Title>
        <Card style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <View style={{ flex: 2 }} />
            <Txt variant="label" style={{ flex: 1 }}>{R.headers.day0}</Txt>
            {kind === 84 ? <Txt variant="label" style={{ flex: 1 }}>{R.headers.day28}</Txt> : null}
            <Txt variant="label" style={{ flex: 1 }}>{R.headers.today}</Txt>
          </View>
          {R.rows.map((r, i) => (
            <View key={r.label} style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Txt variant="body" style={{ flex: 2 }}>{r.label}</Txt>
              <Txt variant="bodyStrong" style={{ flex: 1 }}>{rows[i].day0}</Txt>
              {kind === 84 ? <Txt variant="bodyStrong" style={{ flex: 1 }}>{rows[i].day28 ?? ''}</Txt> : null}
              <Txt variant="bodyStrong" style={{ flex: 1 }}>{rows[i].today}</Txt>
            </View>
          ))}
        </Card>
        <Txt variant="bodyLarge">{fill(R.line, vars)}</Txt>
        <Reply tone={reply === 'zero' ? 'win' : 'tint'} text={fill(reply === 'zero' ? R.replyZero : R.replySome, vars)} />
        {moodLine ? <Reply text={R.moodLine} /> : null}
      </>,
      <>
        {reply === 'some' ? (
          <>
            <Button title={R.someButtons[0]} variant="secondary" onPress={() => router.push('/ongoing/decision-chain')} />
            <Button title={R.someButtons[1]} variant="secondary" icon="message" onPress={() => router.push('/coach')} />
          </>
        ) : null}
        {moodLine ? (
          <>
            <Button
              title={R.moodButtons[0]}
              variant="secondary"
              onPress={() => {
                if (doctor) eActions.markCheckDoctor();
                router.push('/doctor');
              }}
            />
            <Button title={R.moodButtons[1]} variant="secondary" icon="message" onPress={() => router.push('/coach')} />
          </>
        ) : null}
        <Button title={R.next} onPress={next} />
      </>,
    );
  }

  // Your body numbers (Day 28 only).
  const B = D.body;
  const s = getState();
  const bpOk = numberOf(top) !== null && numberOf(bottom) !== null;
  const ggtNum = numberOf(ggt);
  const bp = bpOk ? formatBp(top, bottom) : undefined;
  const level = bodyReply ? bpLevel(bp) : 'none';
  const lower = (() => {
    const before = s.health?.bp1?.split('/').map(Number);
    const now2 = bp?.split('/').map(Number);
    const bpLower = before && now2 && before.length === 2 && (now2[0] < before[0] || now2[1] < before[1]);
    const ggtLower = s.health?.ggt1 !== undefined && ggtNum !== null && ggtNum < s.health.ggt1;
    return Boolean(bpLower || ggtLower);
  })();
  const hasBefore = s.health?.bp1 !== undefined || s.health?.ggt1 !== undefined;
  const emergency = currentRegion().emergency;
  return wrap(
    <>
      <Title>{B.title}</Title>
      <Paragraphs lines={[B.body]} />
      <Card style={{ gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <View style={{ flex: 1 }} />
          <Txt variant="label" style={{ flex: 1 }}>{B.headers.before}</Txt>
          <Txt variant="label" style={{ flex: 1 }}>{B.headers.now}</Txt>
        </View>
        {B.rows.map((r, i) => (
          <View key={r.label} style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Txt variant="body" style={{ flex: 1 }}>{r.label}</Txt>
            <Txt variant="bodyStrong" style={{ flex: 1 }}>{(i === 0 ? s.health?.bp1 : s.health?.ggt1 !== undefined ? String(s.health.ggt1) : '') || ''}</Txt>
            <Txt variant="bodyStrong" style={{ flex: 1 }}>{(i === 0 ? bp : ggtNum !== null ? String(ggtNum) : '') || ''}</Txt>
          </View>
        ))}
      </Card>
      {!hasBefore ? <Txt variant="callout" tone="soft">{B.noBefore}</Txt> : null}
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Field placeholder={personal.healthNumbers.fields.top} accessibilityLabel={`${B.rows[0].label}, top`} value={top} onChangeText={(v) => { setBodyReply(null); setTop(v); }} keyboardType="number-pad" maxLength={3} />
        </View>
        <View style={{ flex: 1 }}>
          <Field placeholder={personal.healthNumbers.fields.bottom} accessibilityLabel={`${B.rows[0].label}, bottom`} value={bottom} onChangeText={(v) => { setBodyReply(null); setBottom(v); }} keyboardType="number-pad" maxLength={3} />
        </View>
      </View>
      <Field label={B.rows[1].label} value={ggt} onChangeText={(v) => { setBodyReply(null); setGgt(v); }} keyboardType="decimal-pad" placeholder="0" />
      {bodyReply ? <Reply tone="win" text={bodyReply === 'lower' ? B.replyLower : B.replyOther} /> : null}
      {level === 'high' ? <Reply text={stripSources(B.high)} /> : null}
      {level === 'urgent' ? <Reply tone="sos" text={fill(stripSources(B.urgent), { 'local emergency number': emergency })} /> : null}
    </>,
    bodyReply ? (
      <Button title={D.results.next} onPress={finish} />
    ) : (
      <>
        <Button
          title={B.button}
          disabled={!bpOk && ggtNum === null}
          onPress={() => {
            eActions.saveHealth2({ bp2: bp, ggt2: ggtNum ?? undefined, date2: new Date().toISOString().slice(0, 10) });
            haptics.success();
            setBodyReply(lower ? 'lower' : 'other');
          }}
        />
        <Button title={D.results.next} variant="ghost" onPress={finish} />
      </>
    ),
  );
}
