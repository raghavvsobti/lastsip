/**
 * Per-country settings. The emergency number must be checked for every launch
 * country before release (scope doc, "Must have before launch").
 * examplePrice: local price of one beer (team estimate, local money).
 * exampleExtras: local price of one short taxi ride, the [example extras] placeholder on screen 4.1 (team estimate, never added to a total).
 * Countries not listed fall back to EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER (998).
 */
import { getLocales } from 'expo-localization';

import { env } from './env';

export interface CountryConfig {
  emergency: string;
  /** Helpline for "Call a helpline" on the emergency screen. Empty until the team confirms one. */
  helpline?: string;
  examplePrice?: number;
  exampleExtras?: number;
  currency?: string;
}

export const COUNTRIES: Record<string, CountryConfig> = {
  AE: { emergency: '998', examplePrice: 45, exampleExtras: 30, currency: 'AED' },
  SA: { emergency: '997', currency: 'SAR' },
  GB: { emergency: '999', examplePrice: 5, exampleExtras: 10, currency: 'GBP' },
  IE: { emergency: '112', examplePrice: 6, exampleExtras: 10, currency: 'EUR' },
  US: { emergency: '911', examplePrice: 7, exampleExtras: 12, currency: 'USD' },
  CA: { emergency: '911', examplePrice: 8, exampleExtras: 12, currency: 'CAD' },
  AU: { emergency: '000', examplePrice: 11, exampleExtras: 15, currency: 'AUD' },
  NZ: { emergency: '111', examplePrice: 11, exampleExtras: 15, currency: 'NZD' },
  IN: { emergency: '112', examplePrice: 200, exampleExtras: 150, currency: 'INR' },
  SG: { emergency: '995', examplePrice: 12, exampleExtras: 10, currency: 'SGD' },
  DE: { emergency: '112', examplePrice: 4, exampleExtras: 10, currency: 'EUR' },
  FR: { emergency: '112', examplePrice: 6, exampleExtras: 10, currency: 'EUR' },
  ES: { emergency: '112', examplePrice: 3, exampleExtras: 8, currency: 'EUR' },
  IT: { emergency: '112', examplePrice: 5, exampleExtras: 10, currency: 'EUR' },
  NL: { emergency: '112', examplePrice: 5, exampleExtras: 12, currency: 'EUR' },
};

export interface Region {
  code: string | null;
  emergency: string;
  helpline?: string;
  currency: string;
  examplePrice: number;
  exampleExtras: number;
  locale: string;
}

export function currentRegion(): Region {
  const locale = getLocales()[0];
  const code = locale?.regionCode ?? null;
  const c = (code && COUNTRIES[code]) || undefined;
  return {
    code,
    emergency: c?.emergency ?? env.defaultEmergencyNumber,
    helpline: c?.helpline,
    currency: c?.currency ?? locale?.currencyCode ?? 'AED',
    examplePrice: c?.examplePrice ?? 45,
    exampleExtras: c?.exampleExtras ?? 30,
    locale: locale?.languageTag ?? 'en',
  };
}
