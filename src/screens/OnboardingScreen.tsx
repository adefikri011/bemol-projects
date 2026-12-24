import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fontFamilies, radius, spacing } from '../theme';
import { ONBOARDING_IMAGE_SOURCE } from '../assets/onboarding';

/**
 * Minimal destination scaffold for `01.1 · Onboarding`.
 * Replace with the full Onboarding flow in the next implementation step.
 */
export function OnboardingScreen() {
  const { width, height } = useWindowDimensions();
  const imageSize = Math.min(width * 0.92, height * 0.52, 520);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Image
          source={ONBOARDING_IMAGE_SOURCE}
          resizeMode="contain"
          style={{ width: imageSize, height: imageSize }}
          accessibilityLabel="Ilustrasi layanan otomotif BEMOL"
        />

        <View style={styles.copy}>
          <View style={styles.brandRow}>
            <Text allowFontScaling={false} style={styles.brand}>
              BEMOL
            </Text>
            <View style={styles.brandDot} />
          </View>
          <Text allowFontScaling={false} style={styles.tagline}>
            Bengkel Terverifikasi &amp; Bantuan Jalan
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.obsidian,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  copy: {
    alignItems: 'center',
    marginTop: spacing.sm,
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
    color: colors.textOnObsidian,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    marginLeft: 4,
    marginBottom: 6,
  },
  tagline: {
    marginTop: spacing.xs,
    fontFamily: fontFamilies.medium,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.3,
    textAlign: 'center',
    color: colors.textOnObsidianMuted,
  },
});
