import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SignOutButton } from '../features/auth/components/SignOutButton';
import { colors, fontFamilies, radius, spacing } from '../theme';

/**
 * Minimal destination scaffold for `02.1 · Beranda Pemilik`.
 * Replace with the authenticated Owner home route once implemented.
 */
export function OwnerHomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <View style={styles.brandRow}>
          <Text allowFontScaling={false} style={styles.brand}>
            BEMOL
          </Text>
          <View style={styles.brandDot} />
        </View>
        <Text allowFontScaling={false} style={styles.caption}>
          02.1 · Beranda Pemilik
        </Text>
        <SignOutButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  brand: {
    fontFamily: fontFamilies.extraBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1.2,
    color: colors.obsidian,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    marginLeft: 4,
    marginBottom: 6,
  },
  caption: {
    marginTop: spacing.md,
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.3,
    color: colors.textSecondary,
  },
});
