import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fontFamilies } from '../theme';
import { onboardingColors as colors } from '../features/onboarding/theme';

export function AuthScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.brandRow}>
          <Text allowFontScaling={false} style={styles.brand}>BEMOL</Text>
          <View style={styles.dot} />
        </View>
        <Text allowFontScaling={false} style={styles.title}>Selamat datang</Text>
        <Text allowFontScaling={false} style={styles.subtitle}>
          Lanjutkan ke BEMOL untuk menemukan layanan otomotif tepercaya.
        </Text>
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
    paddingHorizontal: 28,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  brand: {
    fontFamily: fontFamilies.extraBold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -1.2,
    color: colors.ink,
  },
  dot: {
    width: 7,
    height: 7,
    marginLeft: 3,
    marginBottom: 6,
    backgroundColor: colors.accent,
  },
  title: {
    marginTop: 22,
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 8,
    maxWidth: 300,
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    color: colors.muted,
  },
});
