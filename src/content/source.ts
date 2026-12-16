/**
 * Typed access to the generated copy tree (src/content/generated/scripts.json),
 * which `scripts/build-content.mjs` builds from content/full_scripts_v2.md.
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
