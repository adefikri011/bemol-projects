import type { LaunchDestination } from '../features/onboarding/types';
import type { SetupRole } from '../features/setup/types';

export type BootDestination = LaunchDestination;

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  ForgotPassword: undefined;
  OtpVerification: { target: string; flow?: 'register' | 'password-reset' } | undefined;
  RoleSelection: { initialRole?: SetupRole } | undefined;
  GpsPermission: { role: SetupRole };
  OwnerHome: undefined;
  MitraHome: undefined;
  UiKitPreview: undefined;
};
