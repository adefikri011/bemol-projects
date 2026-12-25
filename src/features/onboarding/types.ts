import type { ImageSourcePropType } from 'react-native';

export type LaunchDestination =
  | 'Onboarding'
  | 'Auth'
  | 'RoleSelection'
  | 'OwnerHome'
  | 'MitraHome';

export interface OnboardingSlideItem {
  id: string;
  kicker: string;
  kickerColor: string;
  kickerRing?: boolean;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
}

export interface OnboardingScreenProps {
  onComplete: () => void;
}
