import { colors, spacing, radius } from '../../theme';

export const authColors = {
  canvas: colors.canvas,
  surface: colors.surface,
  ink: colors.textPrimary,
  accent: colors.accent,
  border: colors.border,
  muted: '#8A8A8E',
  secondary: colors.textSecondary,
  track: '#ECECE6',
  danger: colors.dangerText,
  successText: colors.successText,
  successBg: colors.successBg,
} as const;

export const authSpacing = {
  horizontal: spacing.xl,
} as const;

export const authRadius = {
  input: radius.miniCard,
  pill: radius.pill,
} as const;
