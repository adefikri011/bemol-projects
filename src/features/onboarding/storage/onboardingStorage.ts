import AsyncStorage from '@react-native-async-storage/async-storage';

import { getAuthSession, saveAuthSession, type StoredAuthSession } from '../../auth/storage/authSessionStorage';
import {
  getSelectedRole,
  hasCompletedInitialSetup,
  saveSelectedRole,
} from '../../setup/storage/setupStorage';
import type { LaunchDestination } from '../types';

export const ONBOARDING_SEEN_KEY = '@bemol/has_seen_onboarding';
export { AUTH_SESSION_KEY } from '../../auth/storage/authSessionStorage';

const LEGACY_SESSION_ROLE_KEY = '@bemol/session_role';
const LEGACY_ONBOARDING_KEY = '@bemol/onboarding_completed';

export type StoredSession = StoredAuthSession;

export async function getStoredSession(): Promise<StoredSession | null> {
  const [storedSession, legacyRole] = await Promise.all([
    getAuthSession(),
    AsyncStorage.getItem(LEGACY_SESSION_ROLE_KEY),
  ]);

  if (storedSession) return storedSession;
  if (legacyRole === 'owner' || legacyRole === 'mitra') {
    const migratedSession: StoredSession = { role: legacyRole };
    await saveAuthSession(migratedSession.role);
    await AsyncStorage.removeItem(LEGACY_SESSION_ROLE_KEY);
    return migratedSession;
  }
  return null;
}

export async function markOnboardingSeen(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDING_SEEN_KEY, 'true');
}

export async function resetOnboardingFlag(): Promise<void> {
  await AsyncStorage.multiRemove([ONBOARDING_SEEN_KEY, LEGACY_ONBOARDING_KEY]);
}

export async function resolveInitialRoute(): Promise<LaunchDestination> {
  try {
    const [session, hasSeen, legacySeen, setupComplete] = await Promise.all([
      getStoredSession(),
      AsyncStorage.getItem(ONBOARDING_SEEN_KEY),
      AsyncStorage.getItem(LEGACY_ONBOARDING_KEY),
      hasCompletedInitialSetup(),
    ]);

    if (session) {
      const savedRole = await getSelectedRole();
      if (!setupComplete) {
        if (!savedRole) await saveSelectedRole(session.role);
        return 'RoleSelection';
      }
      const role = savedRole ?? session.role;
      if (role !== session.role) await saveAuthSession(role);
      return role === 'owner' ? 'OwnerHome' : 'MitraHome';
    }

    if (hasSeen === 'true' || legacySeen === 'true') {
      if (hasSeen !== 'true') await markOnboardingSeen();
      return 'Auth';
    }

    return 'Onboarding';
  } catch (error: unknown) {
    console.error('Unable to resolve onboarding launch state.', error);
    return 'Auth';
  }
}

// Future logout() must clear only AUTH_SESSION_KEY, never ONBOARDING_SEEN_KEY.
