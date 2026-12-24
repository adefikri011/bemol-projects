import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, spacing } from '../theme';

export type CardVariant = 'surface' | 'obsidian' | 'mini';

interface CardProps extends ViewProps {
  variant?: CardVariant;
  padded?: boolean;
}

export function Card({
  variant = 'surface',
  padded = true,
  style,
  children,
  ...rest
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variant === 'obsidian' && styles.obsidian,
        variant === 'mini' && styles.mini,
        padded && (variant === 'mini' ? styles.padMini : styles.padDefault),
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mini: {
    borderRadius: radius.miniCard,
  },
  obsidian: {
    backgroundColor: colors.obsidian,
    borderColor: colors.borderObsidian,
  },
  padDefault: {
    padding: spacing.md,
  },
  padMini: {
    padding: spacing.sm,
  },
});