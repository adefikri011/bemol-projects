import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { fontFamilies } from '../../../theme';
import { setupColors as colors, setupRadius } from '../theme';
import type { RoleOptionItem } from '../types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function RoleChoiceCard({
  item,
  selected,
  reduceMotion,
  onPress,
}: {
  item: RoleOptionItem;
  selected: boolean;
  reduceMotion: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <AnimatedPressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      onPressIn={() => {
        if (!reduceMotion) {
          // eslint-disable-next-line react-hooks/immutability
          scale.value = withSpring(0.985);
        }
      }}
      onPressOut={() => {
        if (!reduceMotion) {
          // eslint-disable-next-line react-hooks/immutability
          scale.value = withSpring(1);
        }
      }}
      style={[
        styles.card,
        selected ? styles.selected : styles.unselected,
        pressStyle,
      ]}
    >
      {selected && (
        <View style={styles.check}>
          <Check size={14} color={colors.ink} strokeWidth={3} />
        </View>
      )}
      <Image source={item.image} resizeMode="contain" style={styles.image} />
      <View style={styles.copy}>
        <Text allowFontScaling={false} style={styles.title}>{item.title}</Text>
        <Text allowFontScaling={false} style={styles.subtitle}>{item.subtitle}</Text>
        <View style={styles.features}>
          {item.features.map((feature) => (
            <Text key={feature} allowFontScaling={false} style={styles.feature}>
              · {feature}
            </Text>
          ))}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 164,
    borderRadius: setupRadius.card,
    backgroundColor: colors.surface,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selected: { borderWidth: 2, borderColor: colors.ink },
  unselected: { borderWidth: 1, borderColor: colors.border },
  image: { width: 104, height: 116 },
  copy: { flex: 1, paddingRight: 16 },
  title: { fontFamily: fontFamilies.bold, fontSize: 16, lineHeight: 21, color: colors.ink },
  subtitle: { marginTop: 4, fontFamily: fontFamilies.regular, fontSize: 12, lineHeight: 17, color: colors.secondary },
  features: { marginTop: 6, gap: 2 },
  feature: { fontFamily: fontFamilies.medium, fontSize: 10.5, lineHeight: 15, color: colors.muted },
  check: {
    position: 'absolute',
    zIndex: 1,
    top: 11,
    right: 11,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
});
