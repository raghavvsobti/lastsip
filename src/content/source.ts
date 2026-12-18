/**
 * Typed access to the generated copy tree (src/content/generated/scripts.json),
 * which `scripts/build-content.mjs` builds from content/full_scripts_v3.md.
 * Lookups throw when a section or table is missing, so a renamed heading in the
 * copy fails the content tests instead of shipping an empty screen.
 */
import data from './generated/scripts.json';

export type TableRow = Record<string, string>;
export interface Section {
  key: string;
  title: string;
  level: number;
  fields: { label: string; value: string }[];
  bullets: { indent: number; text: string }[];
  paragraphs: string[];
  tables: { header: string[]; rows: TableRow[] }[];
}

const sections = (data as unknown as { sections: Record<string, Section> }).sections;

export function section(key: string): Section {
  const s = sections[key];
  if (!s) throw new Error(`Copy section not found: "${key}"`);
  return s;
}

export function table(key: string, index = 0): TableRow[] {
  const t = section(key).tables[index];
  if (!t) throw new Error(`Copy table ${index} not found in "${key}"`);
  return t.rows;
}

/** Removes the markdown bold markers the copy uses for emphasis, e.g. "**(best answer)**". */
export const unbold = (s: string) => s.replace(/\*\*/g, '');

/* ---- Helpers for copy that is parsed rather than retyped (workstream E) ---- */

/** Every field of a section, in order (labels can repeat, e.g. "Options"). */
export function fieldList(key: string): { label: string; value: string }[] {
  return section(key).fields;
}

/** The nth field whose label equals (or, with `prefix`, starts with) `label`. */
export function field(key: string, label: string, nth = 0, prefix = false): string {
  const hit = fieldList(key).filter((f) => (prefix ? f.label.startsWith(label) : f.label === label))[nth];
  if (!hit) throw new Error(`Copy field "${label}" (${nth}) not found in "${key}"`);
  return hit.value;
}

/** Body paragraphs of a section without the "Screen type" and "Dev note" lines. */
export function body(key: string): string[] {
  return section(key).paragraphs.filter((p) => !/^(Screen type:|Dev notes?:|Dev note)/.test(p)).map(cleanTags);
}

export function bulletsOf(key: string): string[] {
  return section(key).bullets.map((b) => cleanTags(b.text));
}

/** Drops the `[advisor]` mark that the approved file keeps for the medical sign-off list. */
export const cleanTags = (s: string) => s.replace(/\s*`\[advisor\]`/g, '').replace(/\*\*/g, '').trim();

/** "A / B / C" to ["A", "B", "C"], without outer quotes or a trailing "(note)". */
export function list(value: string): string[] {
  return value
    .replace(/\s*\([^)]*\)\s*$/, '')
    .split(' / ')
    .map((x) => unquote(x.trim()));
}

/** Removes one pair of outer double quotes ("Saved." becomes Saved.). */
export function unquote(s: string): string {
  const m = /^"([\s\S]*)"$/.exec(s.trim());
  return m && !m[1].includes('"') ? m[1] : s.trim();
}

/** A bullet written as "**Label:** value" (Home lists): the value after the label. */
export function labelled(key: string, label: string): string {
  const hit = section(key).bullets.map((b) => b.text.replace(/\*\*/g, '')).find((b) => b.startsWith(`${label}:`));
  if (!hit) throw new Error(`Copy bullet "${label}" not found in "${key}"`);
  return hit.slice(label.length + 1).trim();
}
