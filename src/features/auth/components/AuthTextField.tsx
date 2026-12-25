import React, { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

import { fontFamilies } from '../../../theme';
import { authColors as colors, authRadius } from '../theme';

export function AuthTextField({
  label, value, placeholder, onChangeText, error, secureTextEntry, password,
  leading, right, keyboardType = 'default', autoCapitalize = 'sentences',
}: {
  label: string; value: string; placeholder: string;
  onChangeText: (value: string) => void; error?: string;
  secureTextEntry?: boolean; password?: boolean; leading?: ReactNode; right?: ReactNode;
  keyboardType?: KeyboardTypeOptions; autoCapitalize?: 'none' | 'sentences';
}) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.wrap}>
      <View style={styles.labelRow}><Text allowFontScaling={false} style={styles.label}>{label}</Text>{right}</View>
      <View style={[styles.input, focused && styles.focused, error ? styles.errorBorder : null]}>
        {leading && <View style={styles.leading}>{leading}</View>}
        <TextInput
          value={value} placeholder={placeholder} placeholderTextColor={colors.muted}
          onChangeText={onChangeText} secureTextEntry={secureTextEntry && !visible}
          keyboardType={keyboardType} autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          allowFontScaling={false} style={styles.text}
        />
        {password && (
          <Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            onPress={() => setVisible((current) => !current)} hitSlop={8} style={styles.toggle}>
            {visible ? <EyeOff size={19} color={colors.secondary} /> : <Eye size={19} color={colors.secondary} />}
          </Pressable>
        )}
      </View>
      {!!error && <Text allowFontScaling={false} style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8 },
  labelRow: { minHeight: 16, marginBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontFamily: fontFamilies.semiBold, fontSize: 12.5, color: colors.secondary },
  input: { height: 48, borderRadius: authRadius.input, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center' },
  focused: { borderWidth: 1.5, borderColor: colors.ink },
  errorBorder: { borderColor: colors.danger },
  leading: { height: 32, borderRightWidth: 1, borderRightColor: colors.border, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  text: { flex: 1, height: '100%', paddingHorizontal: 14, fontFamily: fontFamilies.regular, fontSize: 14, color: colors.ink },
  toggle: { width: 44, height: 52, alignItems: 'center', justifyContent: 'center' },
  error: { marginTop: 5, fontFamily: fontFamilies.medium, fontSize: 12, color: colors.danger },
});
