import AsyncStorage from '@react-native-async-storage/async-storage';

export const AUTH_SESSION_KEY = '@bemol/auth_session';

export type SessionRole = 'owner' | 'mitra';

export interface StoredAuthSession {
  role: SessionRole;
}

export async function getAuthSession(): Promise<StoredAuthSession | null> {
  const stored = await AsyncStorage.getItem(AUTH_SESSION_KEY);
  if (!stored) return null;

  try {
    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'role' in parsed &&
      (parsed.role === 'owner' || parsed.role === 'mitra')
    ) {
      return { role: parsed.role };
    }
  } catch (error: unknown) {
    console.warn('Stored auth session is invalid JSON.', error);
  }

  return null;
}

export async function saveAuthSession(role: SessionRole): Promise<void> {
  await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ role }));
}
