/** WhatsApp number checks. Pure functions, no network. */

export interface Dial {
  /** ISO 3166 region code. */
  iso: string;
  name: string;
  /** Digits only, no plus. */
  dial: string;
}

/** Common launch and diaspora countries. Sorted by name in the picker. */
export const DIAL_CODES: readonly Dial[] = [
  { iso: 'AE', name: 'United Arab Emirates', dial: '971' },
  { iso: 'SA', name: 'Saudi Arabia', dial: '966' },
  { iso: 'QA', name: 'Qatar', dial: '974' },
  { iso: 'KW', name: 'Kuwait', dial: '965' },
  { iso: 'BH', name: 'Bahrain', dial: '973' },
  { iso: 'OM', name: 'Oman', dial: '968' },
  { iso: 'IN', name: 'India', dial: '91' },
  { iso: 'PK', name: 'Pakistan', dial: '92' },
  { iso: 'BD', name: 'Bangladesh', dial: '880' },
  { iso: 'LK', name: 'Sri Lanka', dial: '94' },
  { iso: 'NP', name: 'Nepal', dial: '977' },
  { iso: 'PH', name: 'Philippines', dial: '63' },
  { iso: 'GB', name: 'United Kingdom', dial: '44' },
  { iso: 'IE', name: 'Ireland', dial: '353' },
  { iso: 'US', name: 'United States', dial: '1' },
  { iso: 'CA', name: 'Canada', dial: '1' },
  { iso: 'AU', name: 'Australia', dial: '61' },
  { iso: 'NZ', name: 'New Zealand', dial: '64' },
  { iso: 'SG', name: 'Singapore', dial: '65' },
  { iso: 'MY', name: 'Malaysia', dial: '60' },
  { iso: 'ZA', name: 'South Africa', dial: '27' },
  { iso: 'NG', name: 'Nigeria', dial: '234' },
  { iso: 'KE', name: 'Kenya', dial: '254' },
  { iso: 'EG', name: 'Egypt', dial: '20' },
  { iso: 'JO', name: 'Jordan', dial: '962' },
  { iso: 'LB', name: 'Lebanon', dial: '961' },
  { iso: 'TR', name: 'Turkey', dial: '90' },
  { iso: 'DE', name: 'Germany', dial: '49' },
  { iso: 'FR', name: 'France', dial: '33' },
  { iso: 'ES', name: 'Spain', dial: '34' },
  { iso: 'IT', name: 'Italy', dial: '39' },
  { iso: 'NL', name: 'Netherlands', dial: '31' },
  { iso: 'BE', name: 'Belgium', dial: '32' },
  { iso: 'CH', name: 'Switzerland', dial: '41' },
  { iso: 'SE', name: 'Sweden', dial: '46' },
  { iso: 'NO', name: 'Norway', dial: '47' },
  { iso: 'DK', name: 'Denmark', dial: '45' },
  { iso: 'PL', name: 'Poland', dial: '48' },
  { iso: 'PT', name: 'Portugal', dial: '351' },
  { iso: 'BR', name: 'Brazil', dial: '55' },
  { iso: 'MX', name: 'Mexico', dial: '52' },
];

export const DEFAULT_COUNTRY = 'AE';

/** The picker entry for a region code. Falls back to the default country. */
export function dialFor(iso: string | null | undefined): Dial {
  const code = (iso ?? '').toUpperCase();
  return DIAL_CODES.find((d) => d.iso === code) ?? DIAL_CODES.find((d) => d.iso === DEFAULT_COUNTRY)!;
}

/** Keeps digits only. */
export const digitsOnly = (v: string): string => v.replace(/\D+/g, '');

/**
 * Builds an E.164 number from a country dial code and what the user typed.
 * Accepts spaces, dashes, brackets, a leading 0 (trunk prefix) or a leading + or 00 with the full number.
 * Returns null when the result is not a valid E.164 number.
 */
export function toE164(dial: string, typed: string): string | null {
  const cc = digitsOnly(dial);
  const raw = typed.trim();
  if (!cc || !raw) return null;
  let digits = digitsOnly(raw);
  if (raw.startsWith('+')) {
    // The user typed the whole number with a country code.
    return isE164(`+${digits}`) ? `+${digits}` : null;
  }
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
    return isE164(`+${digits}`) ? `+${digits}` : null;
  }
  digits = digits.replace(/^0+/, '');
  const full = `+${cc}${digits}`;
  return isE164(full) ? full : null;
}

/** E.164: a plus, a first digit 1 to 9, then 7 to 14 more digits (8 to 15 in all). */
export function isE164(v: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(v);
}
