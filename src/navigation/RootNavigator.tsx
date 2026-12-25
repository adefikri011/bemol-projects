import React, { useCallback, useEffect, useRef } from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { MitraHomeScreen } from '../screens/MitraHomeScreen';
import { AuthScreen } from '../features/auth/screens/AuthScreen';
import { ForgotPasswordScreen } from '../features/auth/screens/ForgotPasswordScreen';
import { OtpVerificationScreen } from '../features/auth/screens/OtpVerificationScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { OwnerHomeScreen } from '../screens/OwnerHomeScreen';
import { SplashScreen as BemolSplashScreen } from '../screens/SplashScreen';
import { UiKitPreviewScreen } from '../screens/UiKitPreviewScreen';
import { RoleSelectionScreen } from '../features/setup/screens/RoleSelectionScreen';
import { GpsPermissionScreen } from '../features/setup/screens/GpsPermissionScreen';
import { colors } from '../theme';
import type { BootDestination, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.obsidian,
    card: colors.obsidian,
    text: colors.textOnObsidian,
    border: colors.borderObsidian,
    notification: colors.accent,
  },
};

interface RootNavigatorProps {
  bootDestination: BootDestination | null;
  onSplashLayout: () => void;
}

type SplashRouteProps = NativeStackScreenProps<RootStackParamList, 'Splash'> & {
  bootDestination: BootDestination | null;
  onSplashLayout: () => void;
};

function SplashRoute({
  navigation,
  bootDestination,
  onSplashLayout,
}: SplashRouteProps) {
  const pendingFinishRef = useRef(false);

  // If the splash finishes before the storage check resolves, route as soon as
  // the destination is known instead of guessing.
  useEffect(() => {
    if (pendingFinishRef.current && bootDestination) {
      pendingFinishRef.current = false;
      navigation.replace(bootDestination);
    }
  }, [bootDestination, navigation]);

  const handleFinish = useCallback(() => {
    if (bootDestination) {
      navigation.replace(bootDestination);
    } else {
      pendingFinishRef.current = true;
    }
  }, [bootDestination, navigation]);

  return <BemolSplashScreen onFinish={handleFinish} onLayout={onSplashLayout} />;
}

export function RootNavigator({
  bootDestination,
  onSplashLayout,
}: RootNavigatorProps) {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.obsidian },
        }}
      >
        <Stack.Screen name="Splash" options={{ gestureEnabled: false }}>
          {(props) => (
            <SplashRoute
              {...props}
              bootDestination={bootDestination}
              onSplashLayout={onSplashLayout}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="GpsPermission" component={GpsPermissionScreen} />
        <Stack.Screen name="OwnerHome" component={OwnerHomeScreen} />
        <Stack.Screen name="MitraHome" component={MitraHomeScreen} />
        <Stack.Screen name="UiKitPreview" component={UiKitPreviewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
