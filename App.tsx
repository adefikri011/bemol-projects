import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/navigation/RootNavigator';
import { AuthProvider } from './src/features/auth/context/AuthProvider';
import type { BootDestination } from './src/navigation/types';
import { resolveInitialRoute } from './src/features/onboarding/storage/onboardingStorage';

// Keep the native splash visible until fonts are ready AND the custom animated
// SplashScreen has mounted and reported its first layout.
SplashScreen.preventAutoHideAsync().catch((error: unknown) => {
  console.warn('Unable to keep the native splash screen visible.', error);
});

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  const [bootDestination, setBootDestination] = useState<BootDestination | null>(
    null,
  );
  const nativeSplashHiddenRef = useRef(false);

  useEffect(() => {
    if (fontError) {
      console.error('Unable to load the Plus Jakarta Sans font family.', fontError);
    }
  }, [fontError]);

  // Run auth/onboarding check in parallel with font loading + splash timeline.
  useEffect(() => {
    let active = true;
    resolveInitialRoute()
      .then((destination) => {
        if (active) setBootDestination(destination);
      })
      .catch((error: unknown) => {
        console.error('Unable to resolve the app boot destination.', error);
        if (active) setBootDestination('Auth');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSplashLayout = useCallback(() => {
    if (nativeSplashHiddenRef.current) return;
    nativeSplashHiddenRef.current = true;
    SplashScreen.hideAsync().catch((error: unknown) => {
      nativeSplashHiddenRef.current = false;
      console.error('Unable to hide the native splash screen.', error);
    });
  }, []);

  // Keep native splash up until fonts are ready; custom SplashScreen takes over.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator
          bootDestination={bootDestination}
          onSplashLayout={handleSplashLayout}
        />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
