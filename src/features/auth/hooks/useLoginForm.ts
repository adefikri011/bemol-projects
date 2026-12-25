import { useCallback, useState } from 'react';

import type { AuthErrors, LoginFormState } from '../types';

export function useLoginForm(onLoginSubmit: (state: LoginFormState) => void) {
  const [values, setValues] = useState<LoginFormState>({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});

  const setValue = useCallback(
    (key: keyof LoginFormState, value: string) => {
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: undefined }));
    },
    [],
  );

  const submit = useCallback(() => {
    const nextErrors: AuthErrors = {};
    if (!values.identifier.trim()) nextErrors.identifier = 'Email atau nomor WhatsApp wajib diisi.';
    if (!values.password) nextErrors.password = 'Kata sandi wajib diisi.';
    else if (values.password.length < 6) nextErrors.password = 'Minimal 6 karakter.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onLoginSubmit(values);
  }, [onLoginSubmit, values]);

  return { values, errors, showPassword, setShowPassword, setValue, submit };
}
