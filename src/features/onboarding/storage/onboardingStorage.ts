import AsyncStorage from '@react-native-async-storage/async-storage';

import type { LaunchDestination } from '../types';

export const ONBOARDING_SEEN_KEY = '@bemol/has_seen_onboarding';
export const AUTH_SESSION_KEY = '@bemol/auth_session';

const LEGACY_SESSION_ROLE_KEY = '@bemol/session_role';
const LEGACY_ONBOARDING_KEY = '@bemol/onboarding_completed';

export interface StoredSession {
  role: 'owner' | 'mitra';
}

function parseSession(value: string | null): StoredSession | null {
  if (!value) return null;

  try {
    const parsed: unknown = JSON.parse(value);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'role' in parsed &&
      (parsed.role === 'owner' || parsed.role === 'mitra')
    ) {
      return { role: parsed.role };
    }
  } catch (error: unknown) {
    console.warn('Stored auth session is invalid JSON.', error);
  }

  return null;
}

export async function getStoredSession(): Promise<StoredSession | null> {
  const [storedSession, legacyRole] = await Promise.all([
    AsyncStorage.getItem(AUTH_SESSION_KEY),
    AsyncStorage.getItem(LEGACY_SESSION_ROLE_KEY),
  ]);

  const session = parseSession(storedSession);
  if (session) return session;
  if (legacyRole === 'owner' || legacyRole === 'mitra') {
    const migratedSession: StoredSession = { role: legacyRole };
    await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(migratedSession));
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
    const [session, hasSeen, legacySeen] = await Promise.all([
      getStoredSession(),
      AsyncStorage.getItem(ONBOARDING_SEEN_KEY),
      AsyncStorage.getItem(LEGACY_ONBOARDING_KEY),
    ]);

    if (session) return session.role === 'owner' ? 'OwnerHome' : 'MitraHome';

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
