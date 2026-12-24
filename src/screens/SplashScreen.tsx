import React, { useCallback, useEffect, useRef } from 'react';
import {
  AccessibilityInfo,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { SPLASH_EMBLEM_SOURCE } from '../assets/splashEmblem';
import { colors, fontFamilies } from '../theme';

const BG = colors.obsidian;
const ACCENT = colors.accent;
const REVEAL_MS = 450;
const LOADING_MS = 1850;
const EXIT_DELAY_MS = 2100;
const EXIT_MS = 260;
const REDUCED_HOLD_MS = 300;

export interface SplashScreenProps {
  onFinish: () => void;
  onLayout?: () => void;
}

export function SplashScreen({ onFinish, onLayout }: SplashScreenProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const onFinishRef = useRef(onFinish);
  const mountedRef = useRef(true);
  const finishedRef = useRef(false);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const containerOpacity = useSharedValue(1);
  const artworkScale = useSharedValue(0.94);
  const artworkTranslateY = useSharedValue(8);
  const progress = useSharedValue(0.04);

  const [reduceMotion, setReduceMotion] = React.useState<boolean | null>(null);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const finishOnce = useCallback(() => {
    if (finishedRef.current || !mountedRef.current) return;
    finishedRef.current = true;
    onFinishRef.current();
  }, []);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReduceMotion(enabled);
      })
      .catch((error: unknown) => {
        console.warn('Unable to read the reduced-motion preference.', error);
        if (active) setReduceMotion(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      cancelAnimation(containerOpacity);
      cancelAnimation(artworkScale);
      cancelAnimation(artworkTranslateY);
      cancelAnimation(progress);
    };
    // Shared values are stable references.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reduceMotion === null) return;

    const easing = Easing.out(Easing.cubic);
    if (reduceMotion) {
      /* eslint-disable react-hooks/immutability */
      artworkScale.value = 1;
      artworkTranslateY.value = 0;
      progress.value = 1;
      /* eslint-enable react-hooks/immutability */

      // Imperative shared-value updates start Reanimated animations on the UI thread.
      // eslint-disable-next-line react-hooks/immutability
      containerOpacity.value = withDelay(
        REDUCED_HOLD_MS,
        withTiming(
          0,
          { duration: EXIT_MS, easing },
          (finished) => {
            'worklet';
            if (finished) runOnJS(finishOnce)();
          },
        ),
      );
      fallbackTimerRef.current = setTimeout(
        finishOnce,
        REDUCED_HOLD_MS + EXIT_MS + 150,
      );
      return;
    }

    artworkScale.value = withTiming(1, { duration: REVEAL_MS, easing });
    artworkTranslateY.value = withTiming(0, { duration: REVEAL_MS, easing });
    progress.value = withSequence(
      withTiming(0.82, { duration: LOADING_MS, easing }),
      withTiming(1, { duration: 180, easing }),
    );
    containerOpacity.value = withDelay(
      EXIT_DELAY_MS,
      withTiming(
        0,
        { duration: EXIT_MS, easing },
        (finished) => {
          'worklet';
          if (finished) runOnJS(finishOnce)();
        },
      ),
    );

    fallbackTimerRef.current = setTimeout(
      finishOnce,
      EXIT_DELAY_MS + EXIT_MS + 150,
    );
  }, [
    artworkScale,
    artworkTranslateY,
    containerOpacity,
    finishOnce,
    progress,
    reduceMotion,
  ]);

  const handleLayout = useCallback(
    (_event: LayoutChangeEvent) => onLayout?.(),
    [onLayout],
  );

  const artworkSize = Math.max(
    180,
    Math.min(width * 0.92, height * 0.42, 420),
  );
  const trackWidth = Math.min(width - 72, 280);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));
  const artworkStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: artworkTranslateY.value },
      { scale: artworkScale.value },
    ],
  }));
  const progressStyle = useAnimatedStyle(() => ({
    width: trackWidth * progress.value,
  }));

  return (
    <Animated.View
      style={[styles.root, containerStyle]}
      onLayout={handleLayout}
      accessible={false}
    >
      <StatusBar barStyle="light-content" />

      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 12,
          },
        ]}
      >
        <View style={styles.brandGroup}>
          <Animated.View
            style={[
              styles.artworkWrap,
              { width: artworkSize, height: artworkSize },
              artworkStyle,
            ]}
          >
            <Image
              source={SPLASH_EMBLEM_SOURCE}
              resizeMode="contain"
              style={styles.artwork}
              accessibilityLabel="Ilustrasi layanan otomotif BEMOL"
            />
          </Animated.View>

          <View style={styles.lockup}>
            <View style={styles.wordmarkRow}>
              <Text allowFontScaling={false} style={styles.wordmark}>
                BEMOL
              </Text>
              <View style={styles.wordmarkDot} />
            </View>
            <Text allowFontScaling={false} style={styles.tagline}>
              Bengkel Terverifikasi &amp; Bantuan Jalan
            </Text>
          </View>
        </View>

        <View style={[styles.loading, { width: trackWidth }]}>
          <View style={styles.track}>
            <Animated.View style={[styles.progressFill, progressStyle]} />
          </View>
          <Text allowFontScaling={false} style={styles.loadingLabel}>
            Menyiapkan layanan...
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  brandGroup: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  artwork: {
    width: '100%',
    height: '100%',
  },
  lockup: {
    alignItems: 'center',
    marginTop: -6,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  wordmark: {
    fontFamily: fontFamilies.extraBold,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -1.8,
    color: '#FFFFFF',
  },
  wordmarkDot: {
    width: 7,
    height: 7,
    marginLeft: 3,
    marginBottom: 7,
    borderRadius: 1,
    backgroundColor: ACCENT,
    shadowColor: ACCENT,
    shadowOpacity: 0.7,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 0 },
    elevation: 5,
  },
  tagline: {
    marginTop: 4,
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#A1A1AA',
  },
  loading: {
    alignItems: 'center',
    paddingBottom: 22,
  },
  track: {
    width: '100%',
    height: 3,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: '#26262A',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: ACCENT,
  },
  loadingLabel: {
    marginTop: 10,
    fontFamily: fontFamilies.regular,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.15,
    color: '#71717A',
  },
});

export default SplashScreen;
