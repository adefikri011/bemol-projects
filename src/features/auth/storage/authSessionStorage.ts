export const AUTH_SESSION_KEY = '@bemol/auth_session';
export const LEGACY_SESSION_ROLE_KEY = '@bemol/session_role';

export type SessionRole = 'owner' | 'mitra';

export interface StoredAuthSession {
  role: SessionRole;
  userId: string;
}
