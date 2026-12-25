import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { fontFamilies } from '../../../theme';
import { authColors as colors, authRadius } from '../theme';

export function SocialAuthButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
      <View style={styles.gBadge}>
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Path d="M21.35 12.2c0-.71-.06-1.39-.18-2.05H12v3.88h5.24a4.48 4.48 0 0 1-1.94 2.94v2.49h3.14c1.84-1.69 2.91-4.18 2.91-7.26Z" fill="#4285F4" />
          <Path d="M12 21.2c2.63 0 4.84-.87 6.44-2.35l-3.14-2.49a5.84 5.84 0 0 1-8.7-3.06H3.36v2.56A9.6 9.6 0 0 0 12 21.2Z" fill="#34A853" />
          <Path d="M6.6 13.3a5.96 5.96 0 0 1 0-3.6V7.14H3.36a9.6 9.6 0 0 0 0 8.72l3.24-2.56Z" fill="#FBBC05" />
          <Path d="M12 6.1c1.43 0 2.71.49 3.72 1.45l2.79-2.79A9.22 9.22 0 0 0 3.36 7.14l3.24 2.56A5.82 5.82 0 0 1 12 6.1Z" fill="#EA4335" />
        </Svg>
      </View>
      <Text allowFontScaling={false} style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: 54, borderRadius: authRadius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  gBadge: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fontFamilies.semiBold, fontSize: 14, color: colors.ink },
});
