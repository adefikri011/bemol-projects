import AsyncStorage from '@react-native-async-storage/async-storage';

import type { StoredAuthSession } from '../../auth/storage/authSessionStorage';
import {
  getSelectedRole,
  hasCompletedInitialSetup,
  saveSelectedRole,
} from '../../setup/storage/setupStorage';
import {
  clearLocalSetupCache,
  getProfile,
  PROFILE_CACHE_USER_ID_KEY,
  syncLocalSetupCache,
} from '../../../services/profileService';
import type { LaunchDestination } from '../types';
import { supabase } from '../../../lib/supabase';

export const ONBOARDING_SEEN_KEY = '@bemol/has_seen_onboarding';
export { AUTH_SESSION_KEY } from '../../auth/storage/authSessionStorage';

const LEGACY_ONBOARDING_KEY = '@bemol/onboarding_completed';

export type StoredSession = StoredAuthSession;

export async function getStoredSession(): Promise<StoredSession | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!data.session) return null;

  const { role } = data.session.user.user_metadata;
  const cacheUserId = await AsyncStorage.getItem(PROFILE_CACHE_USER_ID_KEY);
  const cachedRole =
    cacheUserId === data.session.user.id ? await getSelectedRole() : null;
  return {
    userId: data.session.user.id,
    role:
      role === 'owner' || role === 'mitra'
        ? role
        : cachedRole ?? 'owner',
  };
}

export async function markOnboardingSeen(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDING_SEEN_KEY, 'true');
}

export async function resetOnboardingFlag(): Promise<void> {
  await AsyncStorage.multiRemove([ONBOARDING_SEEN_KEY, LEGACY_ONBOARDING_KEY]);
}

export async function resolveInitialRoute(): Promise<LaunchDestination> {
  try {
    const [session, hasSeen, legacySeen, setupComplete, cachedRole, cacheUserId] = await Promise.all([
      getStoredSession(),
      AsyncStorage.getItem(ONBOARDING_SEEN_KEY),
      AsyncStorage.getItem(LEGACY_ONBOARDING_KEY),
      hasCompletedInitialSetup(),
      getSelectedRole(),
      AsyncStorage.getItem(PROFILE_CACHE_USER_ID_KEY),
    ]);

    if (session) {
      const cacheMatchesUser = cacheUserId === session.userId;
      const hasCurrentUserSetup = setupComplete && cacheMatchesUser;
      const currentUserRole = cacheMatchesUser ? cachedRole : null;
      try {
        const profile = await getProfile(session.userId);
        if (profile) {
          await syncLocalSetupCache(profile);
          return profile.has_completed_setup
            ? profile.role === 'owner'
              ? 'OwnerHome'
              : 'MitraHome'
            : 'RoleSelection';
        }
      } catch (error: unknown) {
        console.warn('Unable to refresh the cached profile during launch.', error);
      }

      if (!cacheMatchesUser) {
        await clearLocalSetupCache();
      }
      if (!hasCurrentUserSetup) {
        if (!currentUserRole) await saveSelectedRole(session.role);
        return 'RoleSelection';
      }
      const role = currentUserRole ?? session.role;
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
