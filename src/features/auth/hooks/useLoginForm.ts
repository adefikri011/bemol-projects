import { useCallback, useState } from 'react';

import {
  clearLocalSetupCache,
  friendlyAuthError,
  getProfile,
  syncLocalSetupCache,
  type UserProfile,
} from '../../../services/profileService';
import { supabase } from '../../../lib/supabase';
import type { SetupRole } from '../../setup/types';
import type { AuthErrors, LoginFormState } from '../types';

export interface LoginResult {
  role: SetupRole;
  profile: UserProfile | null;
}

export function useLoginForm(
  onLoginSubmit: (result: LoginResult) => void | Promise<void>,
) {
  const [values, setValues] = useState<LoginFormState>({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback(
    (key: keyof LoginFormState, value: string) => {
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: undefined }));
    },
    [],
  );

  const submit = useCallback(async () => {
    const nextErrors: AuthErrors = {};
    const identifier = values.identifier.trim();
    if (!identifier) {
      nextErrors.identifier = 'Email wajib diisi.';
    } else if (!identifier.includes('@')) {
      nextErrors.identifier =
        'Login nomor WhatsApp sedang disiapkan. Gunakan email terdaftar untuk saat ini.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
      nextErrors.identifier = 'Format email tidak valid.';
    }
    if (!values.password) nextErrors.password = 'Kata sandi wajib diisi.';
    else if (values.password.length < 6) nextErrors.password = 'Minimal 6 karakter.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: identifier.toLowerCase(),
        password: values.password,
      });
      if (error) throw error;
      if (!data.user) throw new Error('Supabase returned no user after sign in.');

      const profile = await getProfile(data.user.id);
      if (profile) await syncLocalSetupCache(profile);
      else await clearLocalSetupCache();
      const metadataRole = data.user.user_metadata.role;
      const role =
        profile?.role ??
        (metadataRole === 'owner' || metadataRole === 'mitra'
          ? metadataRole
          : 'owner');
      await onLoginSubmit({ role, profile });
    } catch (error: unknown) {
      setErrors({ identifier: friendlyAuthError(error) });
    } finally {
      setIsSubmitting(false);
    }
  }, [onLoginSubmit, values]);

  return {
    values,
    errors,
    showPassword,
    setShowPassword,
    setValue,
    submit,
    isSubmitting,
  };
}
