import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export type StatusTone = 'success' | 'warning' | 'danger' | 'neutral' | 'accent';

interface StatusPillProps {
  label: string;
  tone?: StatusTone;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const toneMap: Record<StatusTone, { bg: string; text: string }> = {
  success: { bg: colors.successBg, text: colors.successText },
  warning: { bg: colors.warningBg, text: colors.warningText },
  danger: { bg: colors.dangerBg, text: colors.dangerText },
  neutral: { bg: colors.surfaceSubtle, text: colors.textSecondary },
  accent: { bg: colors.accent, text: colors.textPrimary },
};

export function StatusPill({
  label,
  tone = 'neutral',
  icon,
  style,
}: StatusPillProps) {
  const palette = toneMap[tone];

  return (
    <View style={[styles.pill, { backgroundColor: palette.bg }, style]}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text style={[typography.micro, { color: palette.text }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  iconWrap: {
    marginRight: spacing.xxs,
  },
});