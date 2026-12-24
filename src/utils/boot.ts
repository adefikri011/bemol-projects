import AsyncStorage from '@react-native-async-storage/async-storage';

import type { BootDestination } from '../navigation/types';

/**
 * Persistent keys used by the boot (auth + onboarding) check.
 * The onboarding/auth flows will write to these keys once implemented.
 */
export const BOOT_STORAGE_KEYS = {
  onboardingCompleted: '@bemol/onboarding_completed',
  sessionRole: '@bemol/session_role',
} as const;

export type SessionRole = 'owner' | 'mitra';

/**
 * Resolves where the app should land after the animated splash completes.
 * Runs in parallel with the splash timeline so routing is instantaneous.
 */
export async function resolveBootDestination(): Promise<BootDestination> {
  try {
    const [onboardingCompleted, role] = await Promise.all([
      AsyncStorage.getItem(BOOT_STORAGE_KEYS.onboardingCompleted),
      AsyncStorage.getItem(BOOT_STORAGE_KEYS.sessionRole),
    ]);

    if (onboardingCompleted === 'true') {
      if (role === 'mitra') return 'MitraHome';
      if (role === 'owner') return 'OwnerHome';
    }

    return 'Onboarding';
  } catch (error: unknown) {
    // Storage unavailable/corrupt: never block boot, fall back to onboarding.
    console.warn('Unable to read the saved onboarding or session state.', error);
    return 'Onboarding';
  }
}
