import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Session, User } from '@supabase/supabase-js';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  AUTH_SESSION_KEY,
  LEGACY_SESSION_ROLE_KEY,
} from '../storage/authSessionStorage';
import {
  INITIAL_SETUP_DONE_KEY,
  LOCATION_PREF_KEY,
  USER_ROLE_KEY,
} from '../../setup/storage/setupStorage';
import {
  getProfile,
  PROFILE_CACHE_USER_ID_KEY,
  syncLocalSetupCache,
  type UserProfile,
} from '../../../services/profileService';
import { supabase } from '../../../lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  refreshProfile: () => Promise<UserProfile | null>;
  updateProfile: (profile: UserProfile) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (!session?.user.id) {
      setProfile(null);
      return null;
    }

    const nextProfile = await getProfile(session.user.id);
    setProfile(nextProfile);
    if (nextProfile) await syncLocalSetupCache(nextProfile);
    return nextProfile;
  }, [session]);

  const updateProfile = useCallback((nextProfile: UserProfile) => {
    setProfile(nextProfile);
  }, []);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (error) throw error;
    await AsyncStorage.multiRemove([
      AUTH_SESSION_KEY,
      LEGACY_SESSION_ROLE_KEY,
      INITIAL_SETUP_DONE_KEY,
      USER_ROLE_KEY,
      LOCATION_PREF_KEY,
      PROFILE_CACHE_USER_ID_KEY,
    ]);
    setProfile(null);
  }, []);

  useEffect(() => {
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setProfile(null);
      setIsLoading(nextSession !== null);
    });

    supabase.auth
      .getSession()
      .then(({ data: response, error }) => {
        if (error) throw error;
        if (!active) return;
        setSession(response.session);
        if (!response.session) setIsLoading(false);
      })
      .catch((error: unknown) => {
        console.error('Unable to restore the Supabase auth session.', error);
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!session?.user.id) {
      return () => {
        active = false;
      };
    }

    getProfile(session.user.id)
      .then(async (nextProfile) => {
        if (!active) return;
        setProfile(nextProfile);
        if (nextProfile) await syncLocalSetupCache(nextProfile);
      })
      .catch((error: unknown) => {
        console.error('Unable to hydrate the signed-in user profile.', error);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      isLoading,
      refreshProfile,
      updateProfile,
      signOut,
    }),
    [isLoading, profile, refreshProfile, session, signOut, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
