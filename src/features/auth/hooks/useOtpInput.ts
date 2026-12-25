import { useCallback, useEffect, useRef, useState } from 'react';
export function useOtpInput(onVerifyOtp: (code: string) => void) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(60);
  const refs = useRef<({ focus: () => void } | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const setDigit = useCallback((index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    setDigits((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });
    if (digit && index < 5) refs.current[index + 1]?.focus();
  }, []);

  const backspace = useCallback((index: number) => {
    if (index > 0) refs.current[index - 1]?.focus();
  }, []);

  const resend = useCallback(() => {
    if (seconds === 0) setSeconds(60);
  }, [seconds]);

  const verify = useCallback(() => {
    if (digits.every(Boolean)) onVerifyOtp(digits.join(''));
  }, [digits, onVerifyOtp]);

  return { digits, seconds, refs, setDigit, backspace, resend, verify };
}
