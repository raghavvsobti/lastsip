import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { day0, days } from '@/content';
import { fill } from '@/logic/copy';
import { day7Context } from '@/logic/program';
import { dateStart, day7Lock } from '@/logic/day7';
import { useApp } from '@/store';
import { programState } from '@/store/derived';
import { actions } from '@/store/actions';

/**
 * 7.0a Day 7 closed (locked users only). Body by lock: a set stop day, a clinic stay,
 * a baby flag, the `withdrawal` route or the `medicine` route.
 */
export function Day7Closed() {
  const d = days.day7.closed;
  const p = useApp(programState);
  const flag = p.pregnancy ?? 'none';
  const plan = p.doctorPlan ?? {};
  const lock = day7Lock(day7Context(p));
  const date = plan.date ? new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(dateStart(plan.date))) : undefined;
  const body: readonly string[] =
    (plan.outcome === 'medicine' || plan.outcome === 'taper') && date
      ? [fill(d.bodyStopDay, { date })]
      : plan.outcome === 'clinic'
        ? [d.bodyClinic]
        : flag !== 'none' && flag !== 'trying_stop_now' && flag !== 'bf_stop_now'
          ? [day0.babyFlags.closedBody[flag]]
          : p.route === 'medicine'
            ? d.bodyMedicine
            : d.bodyWithdrawal;
  const locked = p.route === 'withdrawal' || p.route === 'medicine';
  return (
    <Screen
      topBar={<TopBar mode="close" />}
      footer={
        <>
          {lock === 'imHome' ? <Button title={day0.doctorPlan.home.imHome} onPress={() => actions.doctorHome()} /> : null}
          {lock === 'setStopDay' || lock === 'setClinicDay' ? (
            <Button title={lock === 'setStopDay' ? day0.doctorPlan.home.setStopDay : day0.doctorPlan.home.setClinicDay} onPress={() => router.push('/doctor?date=1')} />
          ) : null}
          <Button title={d.buttons.talked} variant={lock === 'doctorPlan' || lock === 'talkedToDoctor' ? 'primary' : 'secondary'} onPress={() => router.push('/doctor')} />
          <Button title={d.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
          <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
        </>
      }
    >
      <Title>{d.title}</Title>
      <Paragraphs lines={body} />
      {locked ? (
        <Pressable accessibilityRole="link" onPress={() => router.push('/doctor-help')} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Txt variant="callout" tone="primary" style={{ textDecorationLine: 'underline' }}>
            {d.link}
          </Txt>
        </Pressable>
      ) : null}
    </Screen>
  );
}
