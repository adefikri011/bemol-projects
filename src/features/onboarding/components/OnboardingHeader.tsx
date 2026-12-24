import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import { onboardingColors as colors, onboardingSpacing } from '../theme';

interface OnboardingHeaderProps {
  activeIndex: number;
  onBack: () => void;
  onSkip: () => void;
}

export function OnboardingHeader({
  activeIndex,
  onBack,
  onSkip,
}: OnboardingHeaderProps) {
  const insets = useSafeAreaInsets();
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === 2;

  return (
    <View style={[styles.header, { height: 52 + insets.top, paddingTop: insets.top }]}>
      <View style={styles.left}>
        {isFirst ? (
          <View style={styles.wordmarkRow}>
            <Text allowFontScaling={false} style={styles.wordmark}>BEMOL</Text>
            <View style={styles.dot} />
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            onPress={onBack}
            style={styles.backButton}
            hitSlop={8}
          >
            <ArrowLeft size={22} color={colors.ink} strokeWidth={2} />
          </Pressable>
        )}
      </View>

      {!isLast && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Lewati onboarding"
          onPress={onSkip}
          hitSlop={8}
          style={({ pressed }) => [
            styles.skipButton,
            pressed && styles.pressed,
          ]}
        >
          <Text allowFontScaling={false} style={styles.skip}>Lewati</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: onboardingSpacing.horizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    minWidth: 44,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  wordmark: {
    fontFamily: fontFamilies.extraBold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.4,
    color: colors.ink,
  },
  dot: {
    width: 5,
    height: 5,
    marginLeft: 3,
    marginBottom: 3,
    borderRadius: 1.5,
    backgroundColor: colors.accent,
  },
  skipButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingLeft: 12,
  },
  skip: {
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    color: colors.quiet,
  },
  pressed: {
    opacity: 0.5,
  },
});
