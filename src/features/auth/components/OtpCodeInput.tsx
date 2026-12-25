import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { tabularNums } from '../../../theme';
import { authColors as colors } from '../theme';

export function OtpCodeInput({
  digits, refs, setDigit, backspace,
}: {
  digits: string[];
  refs: React.MutableRefObject<({ focus: () => void } | null)[]>;
  setDigit: (index: number, value: string) => void;
  backspace: (index: number) => void;
}) {
  const [focused, setFocused] = useState<number | null>(null);
  return (
    <View style={styles.row}>
      {digits.map((digit, index) => (
        <TextInput key={index}
          ref={(ref) => { refs.current[index] = ref; }}
          value={digit} maxLength={1} keyboardType="number-pad"
          textContentType="oneTimeCode" allowFontScaling={false}
          onChangeText={(value) => setDigit(index, value)}
          onKeyPress={({ nativeEvent }) => { if (nativeEvent.key === 'Backspace' && !digit) backspace(index); }}
          onFocus={() => setFocused(index)} onBlur={() => setFocused(null)}
          style={[styles.box, focused === index && styles.focused, tabularNums]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, justifyContent: 'space-between', marginTop: 20 },
  box: { flex: 1, maxWidth: 54, height: 54, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, textAlign: 'center', fontSize: 20, color: colors.ink },
  focused: { borderWidth: 1.5, borderColor: colors.ink },
});
