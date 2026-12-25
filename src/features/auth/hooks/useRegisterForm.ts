import { useCallback, useMemo, useState } from 'react';

import type { AuthErrors, RegisterFormState } from '../types';

export function useRegisterForm(onRegisterSubmit: (state: RegisterFormState) => void) {
  const [values, setValues] = useState<RegisterFormState>({
    name: '',
    phone: '',
    email: '',
    password: '',
    acceptedTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});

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

  const submit = useCallback(() => {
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
    if (Object.keys(nextErrors).length === 0) onRegisterSubmit(values);
  }, [onRegisterSubmit, values]);

  return { values, errors, strength, showPassword, setShowPassword, setValue, submit };
}
