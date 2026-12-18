import { router, useLocalSearchParams, type Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Field, Reply } from '@/components/controls';
import { PressableScale } from '@/components/pressable-scale';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { later } from '@/content';
import type { MonthlyCardCopy } from '@/content/after-day7';
import { mentionsSelfHarm } from '@/logic/exercises';
import { daysFree } from '@/logic/streak';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { useApp } from '@/store';
import { eActions } from '@/store/e-actions';
import { spacing, useColors } from '@/theme';

/** One monthly card (M4 to M12) in full: opened from Home, a push or Tools > Monthly cards. */
export default function MonthlyCardScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const card = later.monthlyCards.find((c) => c.id === id);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  if (!card) {
    return (
      <Screen topBar={<TopBar mode="close" />}>
        <Txt variant="bodyLarge">{later.monthlyCards[0].title}</Txt>
      </Screen>
    );
  }
  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <CardBody card={card} close={close} />
    </Screen>
  );
}

function CardBody({ card, close }: { card: MonthlyCardCopy; close: () => void }) {
  const c = useColors();
  const now = useNow();
  const free = useApp((s) => daysFree({ freeSince: s.freeSince }, now));
  const isGuide = useApp((s) => s.guide?.status === 'active' || s.guide?.status === 'training');
  const hasPlan = useApp((s) => Boolean(s.relapsePlan));
  const [text, setText] = useState('');
  const [kit, setKit] = useState(['', '', '']);
  const [saved, setSaved] = useState(false);
  const go = (href: Href) => () => router.push(href);
  const [b0, b1, b2] = card.buttons;

  const lines = card.paragraphs;
  const numbered = card.id === 'm10' ? (isGuide ? card.numbered.slice(0, 2) : card.numbered) : [];

  let footer: React.ReactNode = null;
  let extra: React.ReactNode = null;
  switch (card.id) {
    case 'm4':
      footer = (
        <>
          <Button title={b0} onPress={go('/ongoing/thought-check?item=first')} />
          <Button title={b1} variant="ghost" onPress={close} />
        </>
      );
      break;
    case 'm5':
      footer = (
        <>
          <Button title={b1} onPress={go('/ongoing/event-planner?item=type:Dinner%20out')} />
          <Button title={b0} variant="ghost" onPress={close} />
        </>
      );
      break;
    case 'm6':
      extra = (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {card.examples.map((e) => (
              <PressableScale key={e} scaleTo={0.97} accessibilityRole="button" onPress={() => { setSaved(false); setText(e.replace(/^\.\.\./, '').trim()); }} style={{ paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: 20, backgroundColor: c.primaryTint }}>
                <Txt variant="callout" style={{ color: c.onPrimaryTint }}>{e}</Txt>
              </PressableScale>
            ))}
          </View>
          <Field multiline placeholder={card.placeholder} accessibilityLabel={card.placeholder} value={text} onChangeText={(v) => { setSaved(false); setText(v); }} maxLength={120} />
          {saved && card.reply ? <Reply tone="win" text={card.reply} /> : null}
        </>
      );
      footer = saved ? (
        <Button title={later.day28.results.next} onPress={close} />
      ) : (
        <Button title={card.saveButton ?? ''} disabled={!text.trim()} onPress={() => { eActions.saveIdentityLine(text); haptics.success(); setSaved(true); }} />
      );
      break;
    case 'm7':
      footer = (
        <>
          <Button title={b1} onPress={go('/script?kind=morning')} />
          <Button title={b0} variant="ghost" onPress={close} />
        </>
      );
      break;
    case 'm8':
      extra = (
        <>
          {card.fieldLabels.map((l, i) => (
            <Field key={l} label={l} value={kit[i]} onChangeText={(v) => { setSaved(false); setKit((k) => k.map((x, j) => (j === i ? v : x))); }} maxLength={160} />
          ))}
          {saved && card.reply ? <Reply tone="win" text={card.reply} /> : null}
        </>
      );
      footer = saved ? (
        <Button title={later.day28.results.next} onPress={close} />
      ) : (
        <Button
          title={card.saveButton ?? ''}
          disabled={!kit.some((k) => k.trim())}
          onPress={() => {
            if (kit.some(mentionsSelfHarm)) {
              router.push('/crisis?from=check');
              return;
            }
            eActions.saveBigDayKit({ who: kit[0].trim(), where: kit[1].trim(), first: kit[2].trim() });
            haptics.success();
            setSaved(true);
          }}
        />
      );
      break;
    case 'm9':
      footer = (
        <>
          <Button title={b0} onPress={go('/ongoing/event-planner?item=type:Holiday')} />
          <Button title={b1} variant="ghost" onPress={close} />
        </>
      );
      break;
    case 'm10':
      footer = (
        <>
          <Button title={b0} onPress={go('/story')} />
          {isGuide ? null : <Button title={b1} variant="secondary" onPress={go('/guide-invite')} />}
          <Button title={b2 ?? b1} variant="ghost" onPress={close} />
        </>
      );
      break;
    case 'm11':
      footer = <Button title={hasPlan ? card.buttons[0] : (card.buttonNoPlan ?? card.buttons[0])} onPress={go('/ongoing/relapse-plan')} />;
      break;
    case 'm12':
      extra = (
        <>
          <Field multiline placeholder={card.placeholder} accessibilityLabel={card.placeholder} value={text} onChangeText={(v) => { setSaved(false); setText(v); }} maxLength={200} />
          {saved && card.reply ? <Reply tone="win" text={card.reply} /> : null}
        </>
      );
      footer = saved ? (
        <Button title={later.day28.results.next} onPress={close} />
      ) : (
        <Button title={card.saveButton ?? ''} disabled={!text.trim()} onPress={() => { eActions.setAnniversaryPlan(text, 365 - free); haptics.success(); setSaved(true); }} />
      );
      break;
  }
  return (
    <StepLayout footer={footer}>
      <Title>{card.title}</Title>
      <Paragraphs lines={lines} />
      {numbered.length ? <Paragraphs lines={numbered} numbered /> : null}
      {extra}
    </StepLayout>
  );
}
