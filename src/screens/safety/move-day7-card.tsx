/**
 * Home "Move your Day 7?": Day 6 is not done by 8 am on the Day 7 date (0.6d). Only for users who can
 * move Day 7 themselves (`showsDay7DatePicker`), so a doctor's stop day is never offered for moving.
 */
import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Txt } from '@/components/text';
import { personal } from '@/content';
import { moveDay7Prompt, showsDay7DatePicker } from '@/logic/day7';
import { day7Context } from '@/logic/program';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

export function MoveDay7Card({ now }: { now: number }) {
  const H = personal.pickDay7.home;
  const c = useColors();
  const p = useApp(programState);
  const keptFor = useApp((s) => s.plan.keepDay7For);
  const ctx = day7Context(p);
  const date = p.day7Date;
  if (!date || keptFor === date || p.completedAt[7] !== undefined) return null;
  if (!showsDay7DatePicker({ route: p.route ?? 'safe', baby: p.pregnancy ?? 'none', alreadyStopped: p.alreadyStopped, redo: p.redo, doctorPlan: p.doctorPlan }, '6.5d')) return null;
  if (!moveDay7Prompt({ day7Date: date, day6DoneAt: ctx.day6DoneAt }, now)) return null;
  return (
    <Card tone="tint" style={{ gap: spacing.sm }}>
      <Txt variant="heading" accessibilityRole="header" style={{ color: c.onPrimaryTint }}>{H.title}</Txt>
      <Txt variant="body" style={{ color: c.onPrimaryTint }}>{H.body}</Txt>
      <Button size="md" title={H.buttons.pick} onPress={() => router.push('/my-day7')} />
      <Button size="md" variant="secondary" title={H.buttons.keep} onPress={() => actions.keepDay7(date)} />
    </Card>
  );
}
