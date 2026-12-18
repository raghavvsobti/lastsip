/**
 * Fills the approved copy's placeholders, e.g. "Day [day X] free".
 * Placeholders keep their exact bracket text so the copy stays word for word.
 */
export type Vars = Record<string, string | number | undefined | null>;

export function fill(template: string, vars: Vars): string {
  return template.replace(/\[([^\]]+)\]/g, (whole, name: string) => {
    const v = vars[name];
    return v === undefined || v === null ? whole : String(v);
  });
}

/** Source tags in the copy, e.g. "[NHS]" or "[WHO 2023]". They become source links, never spoken or shown inline. */
export const SOURCE_TAG = /\s?\[((?:WHO|NHS|NIAAA|NIH|NIDA|NCI|CDC|IARC|NICE|ASAM|AASM|SAMHSA|ARG)\b[^\]]*|(?!Day )[A-Z][^\]]*\b(?:19|20)\d{2}\b[^\]]*)\]/g;

export function stripSources(text: string): string {
  return text.replace(SOURCE_TAG, '');
}

export function sourcesOf(text: string): string[] {
  return Array.from(text.matchAll(SOURCE_TAG), (m) => m[1]);
}

/** Removes "(pause)" and "(pause 3s)" markers for on-screen reading. */
export function stripPauses(text: string): string {
  return text.replace(/\s?\(pause(?: \d+s)?\)/g, '').trim();
}

/**
 * The Home reasons strip: two reasons, one reason, or hidden when there are none.
 * Returns null when the strip should be hidden.
 */
export function reasonsStrip(reasons: readonly string[], two: string, one: string): string | null {
  const r = reasons.map((x) => x.trim()).filter(Boolean);
  if (r.length >= 2) return fill(two, { 'reason 1': r[0], 'reason 2': r[1] });
  if (r.length === 1) return fill(one, { 'reason 1': r[0] });
  return null;
}
