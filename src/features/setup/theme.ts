import { colors, spacing, radius } from '../../theme';

export const setupColors = {
  canvas: colors.canvas,
  surface: colors.surface,
  ink: colors.textPrimary,
  secondary: colors.textSecondary,
  muted: '#71717A',
  accent: colors.accent,
  border: colors.border,
  green: colors.successText,
  greenSurface: colors.successBg,
  overlay: 'rgba(20, 20, 22, 0.28)',
} as const;

export const setupSpacing = {
  horizontal: spacing.xl,
  small: spacing.sm,
  medium: spacing.md,
  large: spacing.lg,
} as const;

export const setupRadius = {
  card: 20,
  pill: radius.pill,
} as const;
