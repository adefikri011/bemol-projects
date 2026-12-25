import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import { authColors as colors, authSpacing } from '../theme';

export function AuthHeader({
  onBack,
  onGuest,
  showBack = false,
}: {
  onBack?: () => void;
  onGuest?: () => void;
  showBack?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top, height: 52 + insets.top }]}>
      {showBack ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Kembali" hitSlop={8}
          onPress={onBack} style={styles.back}>
          <ArrowLeft size={22} color={colors.ink} strokeWidth={2} />
        </Pressable>
      ) : (
        <View style={styles.headerSpacer} />
      )}
      <View style={styles.wordmarkRow}>
        <Text allowFontScaling={false} style={styles.wordmark}>BEMOL</Text>
        <View style={styles.dot} />
      </View>
      <View style={styles.headerSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: authSpacing.horizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSpacer: { width: 44, height: 44 },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -12 },
  wordmarkRow: { flexDirection: 'row', alignItems: 'flex-end' },
  wordmark: {
    fontFamily: fontFamilies.extraBold, fontSize: 18, lineHeight: 22,
    letterSpacing: -0.5, color: colors.ink,
  },
  dot: { width: 6, height: 6, marginLeft: 3, marginBottom: 3, borderRadius: 1.5, backgroundColor: colors.accent },
  guest: { fontFamily: fontFamilies.medium, fontSize: 13.5, color: colors.muted },
});
