/**
 * Shared pieces for the daily exercises: personal values for the placeholders,
 * the "Skip" footer button, the pregnancy and 0.4b lines, and the "Today in real
 * life" task card shown on the day-complete screens and on Home.
 */
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Checklist } from '@/components/exercise-controls';
import { Reply } from '@/components/controls';
import { Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { day0, exercises } from '@/content';
import { fill } from '@/logic/copy';
import { taskVariant, TASK_BY_DAY, type TaskDay } from '@/logic/exercises';
import { day7ForcedNoDrink } from '@/logic/program';
import { type PregnancyFlag } from '@/logic/safety';
import { getState, useApp, type AppState } from '@/store';
import { exercise } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

const X = exercises;

/** Personal values for the exercise placeholders, with the empty-state rules from the integration notes. */
export function exerciseVars(s: AppState) {
  const support = s.supportPerson?.name?.trim() || s.plan24?.supportName?.trim();
  const beliefId = (s.beliefTest?.belief ?? 'relax') as keyof typeof X.beliefTest.words;
  const optionIndex = ['relax', 'sleep', 'fun', 'stress', 'lonely'].indexOf(beliefId);
  const belief = optionIndex >= 0 ? X.beliefTest.pick.options[optionIndex].replace(/\.$/, '') : X.beliefTest.defaultBelief;
  const places = s.homePlaces?.places ?? [];
  const place = s.homePlaces?.todayPlace?.trim() || places.find((p) => !p.cleared)?.label;
  return {
    supportName: support,
    'support name': support || X.supportCircle.fallbackName,
    belief,
    'belief word': X.beliefTest.words[beliefId] ?? X.beliefTest.words.relax,
    place,
    'local emergency number': currentRegion().emergency,
    'morning thing': s.plan24?.morningThing?.trim() || undefined,
  };
}

/**
 * The baby flag, `already_stopped`, and whether the 0.4b extra lines show (`withdrawal`
 * only, never `already_stopped`). `noDrink` = a baby flag or `already_stopped`: the group
 * that gets the "pregnancy" variants in version 3.
 */
export function usePregnancy(): { pregnancy: PregnancyFlag; stopped: boolean; doctorRoute: boolean; noDrink: boolean } {
  const p = useApp(programState);
  const pregnancy = p.pregnancy ?? 'none';
  const stopped = Boolean(p.alreadyStopped);
  return { pregnancy, stopped, doctorRoute: p.route === 'withdrawal' && !stopped && pregnancy === 'none', noDrink: pregnancy !== 'none' || stopped };
}

/** "Skip" on an exercise: the lesson list shows "Skipped. Do it later." until Day 7 ends. */
export function SkipButton({ stepId, onNext }: { stepId: string; onNext: () => void }) {
  return (
    <Button
      title={X.readiness.skip}
      variant="ghost"
      onPress={() => {
        exercise.skip(stepId);
        onNext();
      }}
    />
  );
}

/** Marks an exercise as done (removes "Skipped") and moves on. */
export function finish(stepId: string, onNext: () => void) {
  if (getState().skipped.includes(stepId)) exercise.unskip(stepId);
  onNext();
}

/** The 0.4b extra line, or the pregnancy line that replaces it. */
export function SafetyLine({ line, extra }: { line: ReturnType<typeof taskVariant>['line']; extra?: string }) {
  const c = useColors();
  if (!line) return null;
  const text = line === 'extra04b' ? extra : line === 'stopped' ? day0.babyFlags.stoppedLine : day0.babyFlags.replacement[line];
  if (!text) return null;
  return (
    <Card tone="win">
      <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
        {text}
      </Txt>
    </Card>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Txt variant="label" tone="primary" accessibilityRole="header">
      {children}
    </Txt>
  );
}

/**
 * "Today in real life": the task for a day, with its pregnancy and 0.4b variants and its
 * own controls (timer, evening reminder, set-up checklist, safety link).
 */
export function TaskCard({ day, compact }: { day: TaskDay; compact?: boolean }) {
  const c = useColors();
  const s = useApp((x) => x);
  const { pregnancy, stopped, doctorRoute, noDrink } = usePregnancy();
  const vars = exerciseVars(s);
  const [unsafeOpen, setUnsafeOpen] = useState(false);
  const id = TASK_BY_DAY[day];
  const T = X.tasks;
  // The next-morning test is not shown with the pregnancy flag (they log "Mood tomorrow morning").
  if (id === 'morning_test' && noDrink) return null;

  const card = T[id];
  const hasPregnantText = 'textPregnant' in card;
  const hasExtra = 'extra04b' in card;
  const v = taskVariant({ pregnancy, stopped, doctorRoute, hasPregnantText, hasExtra });
  const line = v.line;
  let text: string = v.pregnantText && 'textPregnant' in card ? card.textPregnant : card.text;
  if (id === 'clear_one' && !vars.place) text = '';
  if (id === 'first_24h' && !vars['morning thing']) text = text.split(' Tomorrow morning')[0];
  text = fill(text, vars);

  const setUp = s.evening?.setUp ?? [];
  const items = id === 'set_up_tomorrow' ? T.set_up_tomorrow.checklist.filter((_, i) => i < 3 || !(noDrink || s.slipRedo || day7ForcedNoDrink(programState(s)))) : [];

  return (
    <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.lg }}>
      <Txt variant="heading" style={{ color: c.onPrimaryTint }}>
        {card.title}
      </Txt>
      {text ? (
        <Txt variant={compact ? 'callout' : 'body'} style={{ color: c.onPrimaryTint }}>
          {text}
        </Txt>
      ) : null}
      {!compact ? <SafetyLine line={line} extra={'extra04b' in card ? card.extra04b : undefined} /> : null}
      {id === 'wait_10' ? <Button title={T.wait_10.button} icon="clock" variant="secondary" onPress={() => router.push('/wait-timer')} /> : null}
      {id === 'morning_test' ? (
        <Button
          title={T.morning_test.button}
          icon={s.beliefTest?.remindEvening ? 'check' : 'clock'}
          variant="secondary"
          disabled={s.beliefTest?.remindEvening}
          onPress={() => exercise.patch((st) => ({ beliefTest: { belief: st.beliefTest?.belief ?? 'relax', ...st.beliefTest, remindEvening: true } }))}
        />
      ) : null}
      {id === 'set_up_tomorrow' ? (
        <Checklist
          items={items.map((i) => fill(i, vars))}
          checked={setUp.map((i) => fill(i, vars))}
          onToggle={(label) => {
            const raw = items.find((i) => fill(i, vars) === label) ?? label;
            exercise.patch((st) => {
              const ev = st.evening ?? { slots: [], windDown: [], setUp: [] };
              const has = ev.setUp.includes(raw);
              return { evening: { ...ev, setUp: has ? ev.setUp.filter((x) => x !== raw) : [...ev.setUp, raw] } };
            });
          }}
        />
      ) : null}
      {id === 'tell_one' ? (
        <>
          <Pressable accessibilityRole="link" onPress={() => setUnsafeOpen(!unsafeOpen)} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt variant="label" tone="primary" style={{ textDecorationLine: 'underline' }}>
              {T.tell_one.unsafeLink}
            </Txt>
          </Pressable>
          {unsafeOpen ? <Reply tone="sos" text={fill(T.tell_one.unsafeReply, vars)} /> : null}
        </>
      ) : null}
    </Card>
  );
}

/** A small row of the user's own lines (for example SOS: top trigger, plan, truer thought). */
export function Lines({ lines }: { lines: (string | null | undefined | false)[] }) {
  const shown = lines.filter(Boolean) as string[];
  if (!shown.length) return null;
  return (
    <View style={{ gap: spacing.xxs }}>
      {shown.map((l) => (
        <Txt key={l} variant="callout" tone="soft">
          {l}
        </Txt>
      ))}
    </View>
  );
}
