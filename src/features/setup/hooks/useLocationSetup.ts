import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import * as Location from 'expo-location';
import type { User } from '@supabase/supabase-js';

import { completeInitialSetup } from '../storage/setupStorage';
import {
  syncLocalSetupCache,
  upsertProfileSetup,
  type UserProfile,
} from '../../../services/profileService';
import type { SetupRole } from '../types';

export function useLocationSetup(
  role: SetupRole,
  onComplete: (role: SetupRole) => void,
  user: User | null,
  updateProfile: (profile: UserProfile) => void,
) {
  const [isRequesting, setIsRequesting] = useState(false);
  const [isManualSheetVisible, setManualSheetVisible] = useState(false);
  const mounted = useRef(true);
  const requestInProgress = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const finish = useCallback(
    async (location: { mode: 'gps' | 'manual'; city?: string; granted: boolean }) => {
      try {
        if (user) {
          const profile = await upsertProfileSetup(user.id, {
            role,
            location_mode: location.mode,
            manual_city: location.city ?? null,
            location_granted: location.granted,
            has_completed_setup: true,
          });
          await syncLocalSetupCache(profile);
          updateProfile(profile);
        } else {
          await completeInitialSetup(role, location);
        }
        if (mounted.current) onComplete(role);
      } catch (error: unknown) {
        console.error('Unable to save the initial setup preference.', error);
        if (mounted.current) {
          Alert.alert(
            'Pengaturan belum tersimpan',
            'Silakan coba lagi untuk menyelesaikan pengaturan awal.',
          );
        }
      }
    },
    [onComplete, role, updateProfile, user],
  );

  const requestGps = useCallback(async () => {
    if (requestInProgress.current) return;
    requestInProgress.current = true;
    setIsRequesting(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!mounted.current) return;
      if (permission.status === 'granted') {
        await finish({ mode: 'gps', granted: true });
      } else {
        setManualSheetVisible(true);
      }
    } catch (error: unknown) {
      console.warn('Foreground location permission is unavailable.', error);
      if (mounted.current) setManualSheetVisible(true);
    } finally {
      requestInProgress.current = false;
      if (mounted.current) setIsRequesting(false);
    }
  }, [finish]);

  const chooseCity = useCallback(
    async (city: string) => {
      setManualSheetVisible(false);
      await finish({ mode: 'manual', city, granted: false });
    },
    [finish],
  );

  const continueLater = useCallback(async () => {
    setManualSheetVisible(false);
    await finish({ mode: 'manual', granted: false });
  }, [finish]);

  return {
    isRequesting,
    isManualSheetVisible,
    setManualSheetVisible,
    requestGps,
    chooseCity,
    continueLater,
  };
}
