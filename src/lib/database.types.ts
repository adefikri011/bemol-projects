import type { SetupRole } from '../features/setup/types';

export type UserProfile = {
  id: string;
  full_name: string | null;
  phone_number: string | null;
  email: string | null;
  role: SetupRole;
  location_mode: 'gps' | 'manual' | null;
  manual_city: string | null;
  location_granted: boolean | null;
  has_completed_setup: boolean;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: UserProfile;
        Insert: Partial<UserProfile> & Pick<UserProfile, 'id'>;
        Update: Partial<UserProfile>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
