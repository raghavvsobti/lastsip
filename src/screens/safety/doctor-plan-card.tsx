/**
 * Home cards for the 0.4b-plan outcomes (Days 0 to 7): the stop day, "Set my stop day",
 * "Set my clinic day", "I'm home", the taper line, and "Your stop day has passed".
 */
import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Txt } from '@/components/text';
import { day0 } from '@/content';
import { fill } from '@/logic/copy';
import { dateStart, day7Lock, stopDayPassed } from '@/logic/day7';
import { day7Context } from '@/logic/program';
import { localDateKey } from '@/logic/time';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

const dateLabel = (key: string) => new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(dateStart(key)));

export function DoctorPlanCard({ now }: { now: number }) {
  const H = day0.doctorPlan.home;
  const c = useColors();
  const p = useApp(programState);
  const plan = p.doctorPlan ?? {};
  if (!plan.outcome) return null;
  const today = localDateKey(now);
  const ctx = day7Context(p);
  const lock = day7Lock(ctx);
  if (stopDayPassed(ctx, today)) {
    return (
      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>{H.passed}</Txt>
        <Button size="md" title={H.setStopDay} onPress={() => router.push('/doctor?date=1')} />
      </Card>
    );
  }
  if (lock === 'setStopDay' || lock === 'setClinicDay') {
    return <Button title={lock === 'setStopDay' ? H.setStopDay : H.setClinicDay} variant="secondary" onPress={() => router.push('/doctor?date=1')} />;
  }
  if (lock === 'imHome') {
    // "I'm home" from the clinic date onward.
    return plan.date && plan.date <= today ? <Button title={H.imHome} onPress={() => actions.doctorHome()} /> : <Button title={H.setClinicDay} variant="secondary" onPress={() => router.push('/doctor?date=1')} />;
  }
  if ((plan.outcome === 'medicine' || plan.outcome === 'taper') && plan.date && p.completedAt[7] === undefined) {
    return (
      <Card tone="tint" style={{ gap: spacing.xs }}>
        <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>{fill(H.stopDay, { date: dateLabel(plan.date) })}</Txt>
        {plan.outcome === 'taper' && today <= plan.date ? <Txt variant="callout" style={{ color: c.onPrimaryTint }}>{H.taperLine}</Txt> : null}
      </Card>
    );
  }
  return null;
}
