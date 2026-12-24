import React, { useCallback } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { OnboardingScreen as OnboardingFlow } from '../features/onboarding';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const handleComplete = useCallback(
    () => navigation.replace('Auth'),
    [navigation],
  );

  return <OnboardingFlow onComplete={handleComplete} />;
}
