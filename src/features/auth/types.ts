export type AuthTab = 'login' | 'register';

export type AuthErrors = Record<string, string | undefined>;

export interface LoginFormState {
  identifier: string;
  password: string;
}

export interface RegisterFormState {
  name: string;
  phone: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
}
