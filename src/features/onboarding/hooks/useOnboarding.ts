import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { onboardingSlides } from '../data/onboardingSlides';
import type { OnboardingSlideItem } from '../types';

export function useOnboarding(onComplete: () => void) {
  const listRef = useRef<FlatList<OnboardingSlideItem>>(null);
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const { width } = useWindowDimensions();

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReduceMotion(enabled);
      })
      .catch((error: unknown) => {
        console.warn('Unable to read the reduced-motion preference.', error);
      });
    return () => {
      active = false;
    };
  }, []);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const goToIndex = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(index, onboardingSlides.length - 1));
      if (nextIndex === activeIndex) return;
      setActiveIndex(nextIndex);
      listRef.current?.scrollToOffset({
        offset: nextIndex * width,
        animated: !reduceMotion,
      });
    },
    [activeIndex, reduceMotion, width],
  );

  const next = useCallback(() => {
    if (activeIndex === onboardingSlides.length - 1) {
      onComplete();
      return;
    }
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex, onComplete]);

  const back = useCallback(() => goToIndex(activeIndex - 1), [activeIndex, goToIndex]);
  const skip = useCallback(() => onComplete(), [onComplete]);

  const onMomentumScrollEnd = useCallback(
    (event: { nativeEvent: { contentOffset: { x: number } } }) => {
      const index = Math.max(
        0,
        Math.min(
          Math.round(event.nativeEvent.contentOffset.x / Math.max(width, 1)),
          onboardingSlides.length - 1,
        ),
      );
      setActiveIndex(index);
    },
    [width],
  );

  return {
    activeIndex,
    listRef,
    onMomentumScrollEnd,
    onScroll,
    reduceMotion,
    scrollX,
    next,
    back,
    skip,
  };
}
