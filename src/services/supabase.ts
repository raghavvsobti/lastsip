/**
 * The Supabase client. Created on first use, and only when the build has the public settings.
 * The session is kept in the phone's secure storage (Keychain or Keystore), in small pieces,
 * because one value there is limited to about 2 KB and a session is larger.
 */
import 'react-native-url-polyfill/auto';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { env } from '@/config/env';
import { authConfigured } from '@/logic/auth';

const CHUNK = 1800;

/** Storage adapter for supabase-js that splits long values over several secure-store keys. */
export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    const count = await SecureStore.getItemAsync(`${key}.n`);
    if (!count) return SecureStore.getItemAsync(key);
    const parts: string[] = [];
    for (let i = 0; i < Number(count); i++) {
      const part = await SecureStore.getItemAsync(`${key}.${i}`);
      if (part === null) return null;
      parts.push(part);
    }
    return parts.join('');
  },
  async setItem(key: string, value: string): Promise<void> {
    await secureStorage.removeItem(key);
    const parts = value.match(new RegExp(`.{1,${CHUNK}}`, 'gs')) ?? [''];
    for (let i = 0; i < parts.length; i++) await SecureStore.setItemAsync(`${key}.${i}`, parts[i]);
    await SecureStore.setItemAsync(`${key}.n`, String(parts.length));
  },
  async removeItem(key: string): Promise<void> {
    const count = Number(await SecureStore.getItemAsync(`${key}.n`)) || 0;
    for (let i = 0; i < count; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
    await SecureStore.deleteItemAsync(`${key}.n`);
    await SecureStore.deleteItemAsync(key);
  },
};

export const authIsConfigured = (): boolean => authConfigured(env);

let client: SupabaseClient | undefined;

/** The shared client, or undefined when this build has no Supabase settings. */
export function getSupabase(): SupabaseClient | undefined {
  if (!authIsConfigured()) return undefined;
  client ??= createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      ...(Platform.OS === 'web' ? {} : { storage: secureStorage }),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}
