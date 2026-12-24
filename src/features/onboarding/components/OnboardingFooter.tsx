import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { fontFamilies } from '../../../theme';
import { onboardingColors as colors, onboardingRadii, onboardingSpacing } from '../theme';
import { OnboardingPagination } from './OnboardingPagination';
import type { OnboardingSlideItem } from '../types';
import type { SharedValue } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface OnboardingFooterProps {
  activeIndex: number;
  slides: OnboardingSlideItem[];
  width: number;
  scrollX: SharedValue<number>;
  reduceMotion: boolean;
  onPrimary: () => void;
}

export function OnboardingFooter({
  activeIndex,
  slides,
  width,
  scrollX,
  reduceMotion,
  onPrimary,
}: OnboardingFooterProps) {
  const insets = useSafeAreaInsets();
  const isLast = activeIndex === slides.length - 1;
  const buttonScale = useSharedValue(1);
  const animatedButton = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const button = (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={isLast ? 'Mulai Sekarang' : 'Lanjut'}
      onPress={onPrimary}
      onPressIn={() => {
        if (!reduceMotion) {
          // Reanimated shared values are intentionally updated from press handlers.
          // eslint-disable-next-line react-hooks/immutability
          buttonScale.value = withSpring(0.97, { damping: 16, stiffness: 240 });
        }
      }}
      onPressOut={() => {
        if (!reduceMotion) {
          // eslint-disable-next-line react-hooks/immutability
          buttonScale.value = withSpring(1, { damping: 16, stiffness: 240 });
        }
      }}
      style={[
        styles.button,
        isLast ? styles.buttonLast : styles.buttonCompact,
        animatedButton,
      ]}
    >
      <Text
        allowFontScaling={false}
        style={[styles.buttonText, isLast && styles.buttonTextLast]}
      >
        {isLast ? 'Mulai Sekarang' : 'Lanjut'}
      </Text>
      <ArrowRight
        size={18}
        color={isLast ? colors.ink : colors.accent}
        strokeWidth={2.2}
      />
    </AnimatedPressable>
  );

  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: Math.max(insets.bottom, 24) },
      ]}
    >
      {isLast ? (
        <>
          <View style={styles.lastPagination}>
            <OnboardingPagination
              count={slides.length}
              width={width}
              scrollX={scrollX}
              activeIndex={activeIndex}
              reduceMotion={reduceMotion}
            />
          </View>
          {button}
        </>
      ) : (
        <View style={styles.navigationRow}>
          <OnboardingPagination
            count={slides.length}
            width={width}
            scrollX={scrollX}
            activeIndex={activeIndex}
            reduceMotion={reduceMotion}
          />
          {button}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: onboardingSpacing.horizontal,
    paddingTop: 16,
  },
  navigationRow: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastPagination: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: onboardingRadii.pill,
    backgroundColor: colors.ink,
  },
  buttonCompact: {
    height: 52,
    paddingHorizontal: 26,
  },
  buttonLast: {
    height: 54,
    width: '100%',
    paddingHorizontal: 26,
    backgroundColor: colors.accent,
  },
  buttonText: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
    color: colors.surface,
  },
  buttonTextLast: {
    fontFamily: fontFamilies.bold,
    fontSize: 15.5,
    color: colors.ink,
  },
});
