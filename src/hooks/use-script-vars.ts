import { after } from '@/content';
import type { Vars } from '@/logic/copy';
import { useApp } from '@/store';
import { derive } from '@/store/derived';

import { useNow } from './use-now';

/** Values for the on-screen ("Screen:") lines of craving scripts, with the copy's "If empty" rules. */
export function useScriptVars(): Vars {
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  return {
    'reason 1': s.reasons[0],
    'reason 2': s.reasons[1],
    'reason 3': s.reasons[2],
    'day X': d.daysFree === 0 ? undefined : d.daysFree,
    'total free days': d.totalFreeDays,
    'my no line': d.noLine,
    'my plan': s.eveningPlan ?? after.eveningPlan.options[0],
    'money saved': d.saved > 0 ? d.savedText : undefined,
    goal: s.goal?.text,
    // [buddy name] if empty: "my buddy"
    'buddy name': 'my buddy',
    'usual drinking time': s.numbers?.drinkingTime ?? 'your usual time',
  };
}
