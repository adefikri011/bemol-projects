import type { LaunchDestination } from '../features/onboarding/types';

export type BootDestination = LaunchDestination;

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  ForgotPassword: undefined;
  OtpVerification: { target: string } | undefined;
  OwnerHome: undefined;
  MitraHome: undefined;
  UiKitPreview: undefined;
};
