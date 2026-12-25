import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthProvider';
import type { RootStackParamList } from '../../../navigation/types';
import { fontFamilies } from '../../../theme';

export function SignOutButton({ dark = false }: { dark?: boolean }) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut();
      navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
    } catch (error: unknown) {
      console.error('Unable to sign out from Supabase.', error);
      Alert.alert('Belum bisa keluar', 'Periksa koneksi internet lalu coba lagi.');
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isSigningOut, busy: isSigningOut }}
      disabled={isSigningOut}
      onPress={handleSignOut}
      style={styles.button}
    >
      {isSigningOut ? (
        <ActivityIndicator size="small" color={dark ? '#A1A1AA' : '#71717A'} />
      ) : (
        <Text allowFontScaling={false} style={[styles.label, dark && styles.darkLabel]}>
          Keluar (Sign Out)
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    marginTop: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 13,
    color: '#71717A',
  },
  darkLabel: { color: '#A1A1AA' },
});
