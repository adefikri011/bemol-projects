import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import type { OnboardingSlideItem } from '../types';
import { styles } from './OnboardingSlide.styles';

interface OnboardingSlideProps {
  item: OnboardingSlideItem;
  index: number;
  width: number;
  stageHeight: number;
  scrollX: SharedValue<number>;
  reduceMotion: boolean;
  isActive: boolean;
}

export function OnboardingSlide({
  item,
  index,
  width,
  stageHeight,
  scrollX,
  reduceMotion,
  isActive,
}: OnboardingSlideProps) {
  const floatY = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(floatY);
    if (isActive && !reduceMotion) {
      floatY.value = withRepeat(
        withSequence(
          withTiming(-5, {
            duration: 2200,
            easing: Easing.inOut(Easing.quad),
          }),
          withTiming(0, {
            duration: 2200,
            easing: Easing.inOut(Easing.quad),
          }),
        ),
        -1,
        false,
      );
    } else {
      floatY.value = 0;
    }
    return () => cancelAnimation(floatY);
  }, [floatY, isActive, reduceMotion]);

  const animatedArtwork = useAnimatedStyle(() => {
    if (reduceMotion) {
      return {
        opacity: 1,
        transform: [{ scale: 1 }, { translateX: 0 }, { translateY: 0 }],
      };
    }

    const center = index * width;
    const range = [center - width, center, center + width];
    return {
      opacity: interpolate(scrollX.value, range, [0.25, 1, 0.25], Extrapolation.CLAMP),
      transform: [
        {
          scale: interpolate(scrollX.value, range, [0.92, 1, 0.92], Extrapolation.CLAMP),
        },
        {
          translateX: interpolate(
            scrollX.value,
            range,
            [width * 0.14, 0, -width * 0.14],
            Extrapolation.CLAMP,
          ),
        },
        { translateY: floatY.value - 4 },
      ],
    };
  });

  return (
    <View style={[styles.slide, { width }]}>
      <View style={[styles.hero, { height: stageHeight }]}>
        <Animated.View
          style={[styles.imageWrap, { width: width * 0.92 }, animatedArtwork]}
        >
          <Image source={item.image} resizeMode="contain" style={styles.image} />
        </Animated.View>
      </View>

      <View style={styles.copy}>
        <View style={styles.kickerRow}>
          <View
            style={[
              styles.kickerDot,
              {
                backgroundColor: item.kickerColor,
                borderWidth: item.kickerRing ? 1 : 0,
              },
            ]}
          />
          <Text allowFontScaling={false} style={styles.kicker}>
            {item.kicker}
          </Text>
        </View>
        <Text
          allowFontScaling={false}
          style={[styles.title, { fontSize: width < 370 ? 26 : 28 }]}
        >
          {item.title}
        </Text>
        <Text allowFontScaling={false} style={styles.subtitle}>
          {item.subtitle}
        </Text>
      </View>
    </View>
  );
}
