import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Choice, Reply } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { day0 } from '@/content';
import { fill } from '@/logic/copy';
import { DOCTOR_OUTCOMES, dateStart, doctorPlanRange, outcomeAsksDate, type DoctorOutcome } from '@/logic/day7';
import { localDateKey } from '@/logic/time';
import { useNow } from '@/hooks/use-now';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing } from '@/theme';

const dateLabel = (key: string) => new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(dateStart(key)));

/**
 * 0.4b-plan "What did your doctor say?" (replaces the old "I have seen a doctor" confirm).
 * Options 1 to 3 ask for a date (today to today + 60). Every date writes `plan.day7Date`.
 * Pregnant users see the clinic option first. `?date=1` opens straight at the date
 * picker for the Home buttons "Set my stop day" and "Set my clinic day".
 */
export default function DoctorPlanScreen() {
  const P = day0.doctorPlan;
  const params = useLocalSearchParams<{ date?: string }>();
  const { pregnancy = 'none' } = useApp(programState);
  const saved = useApp((s) => s.doctorPlan);
  const [outcome, setOutcome] = useState<DoctorOutcome | null>(params.date && saved.outcome && outcomeAsksDate(saved.outcome) ? saved.outcome : null);
  const [date, setDate] = useState<string | null | undefined>(undefined);
  const [done, setDone] = useState(false);
  const now = useNow(60_000);
  const today = localDateKey(now);
  const range = doctorPlanRange(today);
  const order = pregnancy.startsWith('pregnant') ? (['clinic', ...DOCTOR_OUTCOMES.filter((o) => o !== 'clinic')] as DoctorOutcome[]) : DOCTOR_OUTCOMES;
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const save = (o: DoctorOutcome, d?: string | null) => {
    if (o === 'notSeen') {
      actions.setDoctorPlan(o);
      router.replace('/doctor-help');
      return;
    }
    if (params.date && outcomeAsksDate(o) && d) actions.setDoctorPlanDate(d);
    else actions.setDoctorPlan(o, d);
    setDone(true);
  };

  const dated = outcome && outcomeAsksDate(outcome) ? P[outcome as 'medicine' | 'clinic' | 'taper'] : null;
  const reply = !done || !outcome
    ? null
    : dated
      ? date
        ? fill(dated.replyDate, { date: dateLabel(date) })
        : dated.replyNoDate
      : outcome === 'safeAlone'
        ? P.safeAlone
        : outcome === 'noPlan'
          ? P.noPlan
          : null;

  return (
    <Screen
      topBar={<TopBar />}
      footer={
        done ? (
          outcome === 'noPlan' ? (
            <>
              <Button title={P.noPlanButtons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
              <Button title={P.noPlanButtons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
              <Button title={P.noPlanButtons.back} onPress={close} />
            </>
          ) : (
            <Button title={day0.safeToContinue.button} onPress={close} />
          )
        ) : dated ? (
          <>
            <Button title={day0.auditC.button} disabled={!date} onPress={() => save(outcome!, date)} />
            <Button title={P.dontKnow} variant="secondary" onPress={() => { setDate(null); save(outcome!, null); }} />
          </>
        ) : (
          <Button title={day0.auditC.button} disabled={!outcome} onPress={() => save(outcome!)} />
        )
      }
    >
      <Title>{P.title}</Title>
      {!done && !dated ? (
        <>
          <Txt variant="bodyLarge">{P.body}</Txt>
          <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
            {order.map((o) => (
              <Choice key={o} label={P.options[DOCTOR_OUTCOMES.indexOf(o)]} selected={outcome === o} onPress={() => setOutcome(o)} />
            ))}
          </View>
          <Txt variant="callout" tone="soft">
            {P.under}
          </Txt>
        </>
      ) : null}
      {!done && dated ? (
        <PickerField
          label={dated.question}
          mode="date"
          value={date ? new Date(dateStart(date)) : null}
          display={date ? dateLabel(date) : ''}
          placeholder=" "
          minimumDate={new Date(dateStart(range.earliest))}
          maximumDate={new Date(dateStart(range.latest))}
          onChange={(d) => setDate(localDateKey(d.getTime()))}
          icon="calendar"
        />
      ) : null}
      {reply ? <Reply tone="win" text={reply} /> : null}
    </Screen>
  );
}
