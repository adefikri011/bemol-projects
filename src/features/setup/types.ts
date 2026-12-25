import type { ImageSourcePropType } from 'react-native';

export type SetupRole = 'owner' | 'mitra';

export interface LocationPreference {
  mode: 'gps' | 'manual';
  city?: string;
  granted: boolean;
}

export interface RoleOptionItem {
  role: SetupRole;
  title: string;
  subtitle: string;
  features: string[];
  image: ImageSourcePropType;
}

export interface CityOption {
  id: string;
  label: string;
}
