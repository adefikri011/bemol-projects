import React, { useEffect } from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export function GpsHeroStage({ reduceMotion }: { reduceMotion: boolean }) {
  const { width, height } = useWindowDimensions();
  const floatY = useSharedValue(0);
  const stageHeight = Math.max(170, Math.min(height * 0.43, 360));

  useEffect(() => {
    cancelAnimation(floatY);
    if (reduceMotion) {
      floatY.value = 0;
      return;
    }

    floatY.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 2200, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 2200, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
    return () => cancelAnimation(floatY);
  }, [floatY, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View style={[styles.stage, { height: stageHeight }]}>
      <Animated.View style={[styles.imageWrap, { width: width * 0.82 }, animatedStyle]}>
        <Image
          source={require('../../../../assets/images/setup-gps-location.png')}
          resizeMode="contain"
          style={styles.image}
          accessibilityLabel="Ilustrasi pin lokasi GPS"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { width: '100%', alignItems: 'center', justifyContent: 'center' },
  imageWrap: { height: '100%' },
  image: { width: '100%', height: '100%' },
});
