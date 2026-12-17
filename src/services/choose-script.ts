import { generated } from '@/content';
import type { CravingScriptVersion } from '@/content/generated-modules';
import { getState } from '@/store';

import { pickVersion } from '@/logic/scripts';
import { daysFree } from '@/logic/streak';

export const SCRIPT_KINDS = { main: 1, morning: 2, trigger: 3, night: 4, slip: 5 } as const;
export type ScriptKind = keyof typeof SCRIPT_KINDS;

/**
 * Chooses which craving script version to play now. The main script plays the
 * user's own recording (Script 1, Version A) when they chose "My voice".
 */
export function chooseScript(kind: ScriptKind, forcedVersion?: string): CravingScriptVersion {
  const s = getState();
  const free = daysFree(s, Date.now());
  const n = Object.prototype.hasOwnProperty.call(SCRIPT_KINDS, kind) ? SCRIPT_KINDS[kind] : SCRIPT_KINDS.main;
  const forced = forcedVersion
    ? generated.cravingScripts.find((v) => v.script === n && v.version === forcedVersion && v.unlockDay <= free)
    : undefined;
  if (forced) return forced;
  if (kind === 'main' && s.voice === 'mine' && s.recordingUri) return generated.cravingScripts[0];
  return pickVersion(generated.cravingScripts, n, free, s.scriptPlays);
}
