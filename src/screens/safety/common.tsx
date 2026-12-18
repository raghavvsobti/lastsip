/**
 * Shared safety pieces (version 3): the master danger list, "Call a helpline",
 * the keep-drinking replacement line and the safety input hook.
 */
import { router } from 'expo-router';
import { View } from 'react-native';

import { Card } from '@/components/card';
import { Bullets, SourceLinks } from '@/components/copy-text';
import { Txt } from '@/components/text';
import { CLINICS } from '@/config/clinics';
import { currentRegion } from '@/config/countries';
import { day0, support } from '@/content';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { keepDrinkingLine, type KeepDrinkingLine } from '@/logic/safety';
import { call } from '@/services/calls';
import { useApp } from '@/store';
import { programState, safetyInputOf } from '@/store/derived';
import type { AppState } from '@/store/state';
import { spacing, useColors } from '@/theme';

/** "Call a helpline": the first helpline for the user's country, else the clinic list. */
export function callHelpline() {
  const region = currentRegion();
  const helpline = (region.code ? CLINICS[region.code] : undefined)?.find((e) => e.kind === 'helpline');
  if (helpline) void call(helpline.phone);
  else router.push('/clinics');
}

/** The master danger list (7.7) with an optional lead line, never shortened. */
export function DangerList({ lead, timing = true }: { lead?: string; timing?: boolean }) {
  const c = useColors();
  const emergency = currentRegion().emergency;
  const D = support.dangerList;
  return (
    <Card tone="sos" style={{ gap: spacing.sm }}>
      {lead ? (
        <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
          {fill(stripSources(lead), { 'local emergency number': emergency })}
        </Txt>
      ) : null}
      <Bullets items={D.signs} />
      {timing ? (
        <View style={{ gap: spacing.xs }}>
          <Txt variant="callout" style={{ color: c.onSosSoft }}>
            {stripSources(D.timing)}
          </Txt>
          <SourceLinks tags={sourcesOf(D.timing)} />
        </View>
      ) : null}
    </Card>
  );
}

/** The text that stands in for "keep drinking" lines, or null when the original line shows (or none). */
export function replacementText(k: KeepDrinkingLine): string | null {
  if (k.kind === 'baby') return day0.babyFlags.replacement[k.flag];
  if (k.kind === 'stopped') return day0.babyFlags.stoppedLine;
  if (k.kind === 'stoppedWithdrawal') return day0.babyFlags.stoppedWithdrawalLine;
  return null;
}

export function keepDrinkingOf(s: AppState): KeepDrinkingLine {
  const input = safetyInputOf(s);
  return input ? keepDrinkingLine(input) : { kind: 'none' };
}

export function useKeepDrinking(): KeepDrinkingLine {
  return useApp(keepDrinkingOf);
}

export function useSafety() {
  return useApp(programState);
}

/** A highlighted line at the top of a card (0.4b extra lines, baby flag lines). */
export function TopLine({ text }: { text: string }) {
  const c = useColors();
  return (
    <Card tone="win">
      <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
        {stripSources(text)}
      </Txt>
    </Card>
  );
}
