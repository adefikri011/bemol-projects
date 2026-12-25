import AsyncStorage from '@react-native-async-storage/async-storage';

import { saveAuthSession } from '../../auth/storage/authSessionStorage';
import type { LocationPreference, SetupRole } from '../types';

export const INITIAL_SETUP_DONE_KEY = '@bemol/has_completed_initial_setup';
export const USER_ROLE_KEY = '@bemol/selected_role';
export const LOCATION_PREF_KEY = '@bemol/location_preference';

export async function hasCompletedInitialSetup(): Promise<boolean> {
  return (await AsyncStorage.getItem(INITIAL_SETUP_DONE_KEY)) === 'true';
}

export async function getSelectedRole(): Promise<SetupRole | null> {
  const role = await AsyncStorage.getItem(USER_ROLE_KEY);
  return role === 'owner' || role === 'mitra' ? role : null;
}

export async function saveSelectedRole(role: SetupRole): Promise<void> {
  await AsyncStorage.setItem(USER_ROLE_KEY, role);
}

export async function getLocationPreference(): Promise<LocationPreference | null> {
  const rawValue = await AsyncStorage.getItem(LOCATION_PREF_KEY);
  if (!rawValue) return null;

  try {
    const parsed: unknown = JSON.parse(rawValue);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'mode' in parsed &&
      (parsed.mode === 'gps' || parsed.mode === 'manual') &&
      'granted' in parsed &&
      typeof parsed.granted === 'boolean' &&
      (!('city' in parsed) || typeof parsed.city === 'string')
    ) {
      return {
        mode: parsed.mode,
        granted: parsed.granted,
        ...('city' in parsed && typeof parsed.city === 'string'
          ? { city: parsed.city }
          : {}),
      };
    }
  } catch (error: unknown) {
    console.warn('Stored location preference is invalid JSON.', error);
  }

  return null;
}

export async function completeInitialSetup(
  role: SetupRole,
  location: LocationPreference,
): Promise<void> {
  await AsyncStorage.multiSet([
    [INITIAL_SETUP_DONE_KEY, 'true'],
    [USER_ROLE_KEY, role],
    [LOCATION_PREF_KEY, JSON.stringify(location)],
  ]);
  await saveAuthSession(role);
}

export async function resetInitialSetupFlag(): Promise<void> {
  await AsyncStorage.multiRemove([
    INITIAL_SETUP_DONE_KEY,
    USER_ROLE_KEY,
    LOCATION_PREF_KEY,
  ]);
}
