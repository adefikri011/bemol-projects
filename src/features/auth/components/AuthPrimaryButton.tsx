import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { fontFamilies } from '../../../theme';
import { authColors as colors } from '../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function AuthPrimaryButton({
  label, onPress, reduceMotion, disabled, loading = false,
}: { label: string; onPress: () => void; reduceMotion: boolean; disabled?: boolean; loading?: boolean }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <AnimatedPressable
      accessibilityRole="button"       accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={disabled || loading ? undefined : onPress} disabled={disabled || loading}
      onPressIn={() => { if (!reduceMotion) {
        // eslint-disable-next-line react-hooks/immutability
        scale.value = withSpring(0.97);
      } }}
      onPressOut={() => { if (!reduceMotion) {
        // eslint-disable-next-line react-hooks/immutability
        scale.value = withSpring(1);
      } }}
      style={[styles.button, disabled && styles.disabled, animated]}>
      {loading ? (
        <ActivityIndicator color={colors.ink} />
      ) : (
        <>
          <Text allowFontScaling={false} style={styles.label}>{label}</Text>
          <ArrowRight size={18} color={colors.ink} strokeWidth={2.2} />
        </>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: { height: 52, marginTop: 12, borderRadius: 999, backgroundColor: colors.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  disabled: { opacity: 0.45 },
  label: { fontFamily: fontFamilies.bold, fontSize: 15.5, color: colors.ink },
});
