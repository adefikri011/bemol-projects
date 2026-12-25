import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import { setupColors as colors, setupSpacing } from '../theme';

export function SetupHeader({
  step,
  onBack,
  onLater,
}: {
  step: 1 | 2;
  onBack?: () => void;
  onLater?: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top }]}>
      <View style={styles.topRow}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Kembali" onPress={onBack} hitSlop={8} style={styles.side}>
            <ArrowLeft size={22} color={colors.ink} />
          </Pressable>
        ) : (
          <View style={styles.brandRow}>
            <Text allowFontScaling={false} style={styles.brand}>BEMOL</Text>
            <View style={styles.dot} />
          </View>
        )}
        <View style={styles.stepInfo}>
          <Text allowFontScaling={false} style={styles.stepText}>LANGKAH {step} DARI 2</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressSegment, styles.progressActive]} />
            <View style={[styles.progressSegment, step === 2 && styles.progressActive]} />
          </View>
        </View>
        {onLater ? (
          <Pressable accessibilityRole="button" onPress={onLater} hitSlop={8} style={styles.side}>
            <Text allowFontScaling={false} style={styles.later}>Nanti</Text>
          </Pressable>
        ) : (
          <View style={styles.side} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: setupSpacing.horizontal },
  topRow: { height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  side: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  brandRow: { width: 44, flexDirection: 'row', alignItems: 'flex-end' },
  brand: { fontFamily: fontFamilies.extraBold, fontSize: 14, letterSpacing: -0.4, color: colors.ink },
  dot: { width: 4, height: 4, marginLeft: 2, marginBottom: 2, borderRadius: 1, backgroundColor: colors.accent },
  stepInfo: { flex: 1, alignItems: 'center', gap: 5 },
  stepText: { fontFamily: fontFamilies.bold, fontSize: 9, letterSpacing: 0.7, color: colors.muted },
  progressTrack: { width: 104, height: 3, flexDirection: 'row', gap: 4 },
  progressSegment: { flex: 1, borderRadius: 99, backgroundColor: colors.border },
  progressActive: { backgroundColor: colors.ink },
  later: { fontFamily: fontFamilies.medium, fontSize: 13, color: colors.muted },
});
