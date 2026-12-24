import React, { useCallback } from 'react';
import {
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { onboardingSlides } from '../data/onboardingSlides';
import { useOnboarding } from '../hooks/useOnboarding';
import { markOnboardingSeen } from '../storage/onboardingStorage';
import { onboardingColors as colors } from '../theme';
import type { OnboardingScreenProps, OnboardingSlideItem } from '../types';
import { OnboardingFooter } from '../components/OnboardingFooter';
import { OnboardingHeader } from '../components/OnboardingHeader';
import { OnboardingSlide } from '../components/OnboardingSlide';

const AnimatedFlatList = Animated.createAnimatedComponent(
  FlatList<OnboardingSlideItem>,
);

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const footerBottomPadding = Math.max(insets.bottom, 24);
  const reservedFooterHeight = 16 + 74 + footerBottomPadding;
  const availableStageHeight =
    height - insets.top - 52 - reservedFooterHeight - 182;
  const stageHeight = Math.max(
    220,
    Math.min(height * 0.53, availableStageHeight),
  );

  const completeOnboarding = useCallback(async () => {
    try {
      await markOnboardingSeen();
      onComplete();
    } catch (error: unknown) {
      console.error('Unable to save onboarding completion.', error);
      Alert.alert(
        'Belum tersimpan',
        'Status pengenalan belum dapat disimpan. Silakan coba lagi.',
      );
    }
  }, [onComplete]);

  const {
    activeIndex,
    listRef,
    onMomentumScrollEnd,
    onScroll,
    reduceMotion,
    scrollX,
    next,
    back,
    skip,
  } = useOnboarding(completeOnboarding);

  const renderItem = useCallback(
    ({ item, index }: { item: OnboardingSlideItem; index: number }) => (
      <OnboardingSlide
        item={item}
        index={index}
        width={width}
        stageHeight={stageHeight}
        scrollX={scrollX}
        reduceMotion={reduceMotion}
        isActive={index === activeIndex}
      />
    ),
    [activeIndex, reduceMotion, scrollX, stageHeight, width],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<OnboardingSlideItem> | null | undefined, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width],
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <OnboardingHeader
        activeIndex={activeIndex}
        onBack={back}
        onSkip={skip}
      />

      <AnimatedFlatList
        ref={listRef}
        data={onboardingSlides}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={onScroll}
        onMomentumScrollEnd={onMomentumScrollEnd}
        getItemLayout={getItemLayout}
        contentContainerStyle={styles.listContent}
        accessibilityRole="list"
      />

      <OnboardingFooter
        activeIndex={activeIndex}
        slides={onboardingSlides}
        width={width}
        scrollX={scrollX}
        reduceMotion={reduceMotion}
        onPrimary={next}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  listContent: {
    flexGrow: 1,
  },
});
