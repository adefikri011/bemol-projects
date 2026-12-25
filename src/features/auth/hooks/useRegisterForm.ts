import { useCallback, useMemo, useState } from 'react';

import {
  clearLocalSetupCache,
  friendlyAuthError,
  getProfile,
  syncLocalSetupCache,
  type UserProfile,
} from '../../../services/profileService';
import { supabase } from '../../../lib/supabase';
import type { SetupRole } from '../../setup/types';
import type { AuthErrors, RegisterFormState } from '../types';

export interface RegisterResult {
  hasSession: boolean;
  profile: UserProfile | null;
  role: SetupRole;
}

export function useRegisterForm(
  onRegisterSubmit: (result: RegisterResult) => void | Promise<void>,
) {
  const [values, setValues] = useState<RegisterFormState>({
    name: '',
    phone: '',
    email: '',
    password: '',
    acceptedTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback(
    (key: keyof RegisterFormState, value: string | boolean) => {
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: undefined }));
    },
    [],
  );

  const strength = useMemo(() => {
    let score = 0;
    if (values.password.length >= 8) score++;
    if (/[^A-Za-z0-9]/.test(values.password)) score++;
    if (/[A-Z]/.test(values.password) && /\d/.test(values.password)) score++;
    return score;
  }, [values.password]);

  const submit = useCallback(async () => {
    const nextErrors: AuthErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Nama lengkap wajib diisi.';
    if (!/^8\d{8,12}$/.test(values.phone.replace(/\D/g, '').replace(/^62/, ''))) {
      nextErrors.phone = 'Nomor WhatsApp tidak valid.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Email tidak valid.';
    }
    if (values.password.length < 8) nextErrors.password = 'Minimal 8 karakter.';
    if (!values.acceptedTerms) nextErrors.acceptedTerms = 'Setujui syarat & kebijakan.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;
    setIsSubmitting(true);
    try {
      const role: SetupRole = 'owner';
      const enteredPhone = values.phone.replace(/\D/g, '');
      const nationalPhone = enteredPhone.startsWith('62')
        ? enteredPhone.slice(2)
        : enteredPhone.startsWith('0')
          ? enteredPhone.slice(1)
          : enteredPhone;
      const phoneNumber = `+62${nationalPhone}`;
      const { data, error } = await supabase.auth.signUp({
        email: values.email.trim().toLowerCase(),
        password: values.password,
        options: {
          data: {
            full_name: values.name.trim(),
            phone_number: phoneNumber,
            role,
          },
        },
      });
      if (error) throw error;

      const profile = data.session && data.user
        ? await getProfile(data.user.id)
        : null;
      if (profile) await syncLocalSetupCache(profile);
      else if (data.session) await clearLocalSetupCache();
      await onRegisterSubmit({
        hasSession: data.session !== null,
        profile,
        role: profile?.role ?? role,
      });
    } catch (error: unknown) {
      setErrors({ email: friendlyAuthError(error) });
    } finally {
      setIsSubmitting(false);
    }
  }, [onRegisterSubmit, values]);

  return {
    values,
    errors,
    strength,
    showPassword,
    setShowPassword,
    setValue,
    submit,
    isSubmitting,
  };
}
