import { chooseScript, type ScriptKind } from './choose-script';

it.each(['constructor', 'toString', '__proto__', 'invalid'])('falls back to the main script for malformed kind %s', (kind) => {
  expect(chooseScript(kind as ScriptKind).script).toBe(1);
});
