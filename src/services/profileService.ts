import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  INITIAL_SETUP_DONE_KEY,
  LOCATION_PREF_KEY,
  USER_ROLE_KEY,
} from '../features/setup/storage/setupStorage';
import type { SetupRole } from '../features/setup/types';
import { supabase } from '../lib/supabase';
import type { Database, UserProfile } from '../lib/database.types';

export type { UserProfile } from '../lib/database.types';

export interface ProfileSetupPayload {
  role: SetupRole;
  location_mode: 'gps' | 'manual';
  manual_city?: string | null;
  location_granted: boolean;
  has_completed_setup: true;
}

const profileFields =
  'id, full_name, phone_number, email, role, location_mode, manual_city, location_granted, has_completed_setup, created_at, updated_at';

export const PROFILE_CACHE_USER_ID_KEY = '@bemol/profile_cache_user_id';

export async function getProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select(profileFields)
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function upsertProfileSetup(
  userId: string,
  payload: ProfileSetupPayload,
): Promise<UserProfile> {
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError) throw authError;
  if (!authData.user || authData.user.id !== userId) {
    throw new Error('The current Supabase user does not match the profile being updated.');
  }

  const userMetadata = authData.user.user_metadata;
  const profileData: Database['public']['Tables']['profiles']['Insert'] = {
    id: userId,
    role: payload.role,
    location_mode: payload.location_mode,
    manual_city: payload.manual_city ?? null,
    location_granted: payload.location_granted,
    has_completed_setup: true,
    ...(authData.user.email ? { email: authData.user.email } : {}),
    ...(typeof userMetadata.full_name === 'string'
      ? { full_name: userMetadata.full_name }
      : {}),
    ...(typeof userMetadata.phone_number === 'string'
      ? { phone_number: userMetadata.phone_number }
      : {}),
  };

  const { data, error } = await supabase
    .from('profiles')
    .upsert(profileData, { onConflict: 'id' })
    .select(profileFields)
    .single();

  if (error) throw error;
  return data;
}

export async function syncLocalSetupCache(profile: UserProfile): Promise<void> {
  const entries: [string, string][] = [
    [INITIAL_SETUP_DONE_KEY, String(profile.has_completed_setup)],
    [USER_ROLE_KEY, profile.role],
    [PROFILE_CACHE_USER_ID_KEY, profile.id],
  ];

  if (profile.location_mode) {
    entries.push([
      LOCATION_PREF_KEY,
      JSON.stringify({
        mode: profile.location_mode,
        ...(profile.manual_city ? { city: profile.manual_city } : {}),
        granted: profile.location_granted ?? false,
      }),
    ]);
  }

  await AsyncStorage.multiSet(entries);
  if (!profile.location_mode) {
    await AsyncStorage.removeItem(LOCATION_PREF_KEY);
  }
}

export async function clearLocalSetupCache(): Promise<void> {
  await AsyncStorage.multiRemove([
    INITIAL_SETUP_DONE_KEY,
    USER_ROLE_KEY,
    LOCATION_PREF_KEY,
    PROFILE_CACHE_USER_ID_KEY,
  ]);
}

export function friendlyAuthError(error: unknown): string {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'object' &&
          error !== null &&
          'message' in error &&
          typeof error.message === 'string'
        ? error.message
        : '';
  const normalized = message.toLowerCase();

  if (
    normalized.includes('invalid login credentials') ||
    normalized.includes('invalid credentials')
  ) {
    return 'Email atau kata sandi salah.';
  }
  if (
    normalized.includes('user already registered') ||
    normalized.includes('already been registered')
  ) {
    return 'Email ini sudah terdaftar. Silakan masuk.';
  }
  if (
    normalized.includes('rate limit') ||
    normalized.includes('too many requests') ||
    normalized.includes('email rate limit exceeded')
  ) {
    return 'Terlalu banyak percobaan. Tunggu beberapa saat lalu coba lagi.';
  }
  if (normalized.includes('email not confirmed')) {
    return 'Verifikasi email Anda terlebih dahulu sebelum masuk.';
  }
  if (
    normalized.includes('network') ||
    normalized.includes('fetch failed') ||
    normalized.includes('failed to fetch') ||
    normalized.includes('internet')
  ) {
    return 'Koneksi internet bermasalah. Periksa koneksi Anda lalu coba lagi.';
  }
  return 'Terjadi kendala. Silakan coba lagi.';
}
