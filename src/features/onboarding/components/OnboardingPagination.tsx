import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { onboardingColors as colors } from '../theme';

interface OnboardingPaginationProps {
  count: number;
  width: number;
  scrollX: SharedValue<number>;
  activeIndex: number;
  reduceMotion: boolean;
}

function PaginationPill({
  index,
  width,
  scrollX,
  activeIndex,
  reduceMotion,
}: {
  index: number;
  width: number;
  scrollX: SharedValue<number>;
  activeIndex: number;
  reduceMotion: boolean;
}) {
  const style = useAnimatedStyle(() => {
    if (reduceMotion) {
      return {
        width: activeIndex === index ? 24 : 6,
        backgroundColor: activeIndex === index ? colors.ink : colors.inactive,
      };
    }

    const progress = scrollX.value / Math.max(width, 1);
    return {
      width: interpolate(
        progress,
        [index - 1, index, index + 1],
        [6, 24, 6],
        Extrapolation.CLAMP,
      ),
      backgroundColor: interpolateColor(
        progress,
        [index - 0.5, index, index + 0.5],
        [colors.inactive, colors.ink, colors.inactive],
      ),
    };
  });

  return <Animated.View style={[styles.pill, style]} />;
}

export function OnboardingPagination({
  count,
  width,
  scrollX,
  activeIndex,
  reduceMotion,
}: OnboardingPaginationProps) {
  return (
    <View style={styles.row} accessibilityLabel={`Halaman onboarding`}>
      {Array.from({ length: count }, (_, index) => (
        <PaginationPill
          key={index}
          index={index}
          width={width}
          scrollX={scrollX}
          activeIndex={activeIndex}
          reduceMotion={reduceMotion}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pill: {
    height: 4,
    borderRadius: 999,
  },
});
