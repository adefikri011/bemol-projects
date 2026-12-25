import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import type { RootStackParamList } from '../../../navigation/types';
import { authColors as colors, authSpacing } from '../theme';
import { AuthHeader } from '../components/AuthHeader';
import { AuthTextField } from '../components/AuthTextField';
import { AuthPrimaryButton } from '../components/AuthPrimaryButton';
import { friendlyAuthError } from '../../../services/profileService';
import { supabase } from '../../../lib/supabase';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [target, setTarget] = useState('');
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => { if (active) setReduceMotion(enabled); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);
  const submit = async () => {
    const email = target.trim().toLowerCase();
    if (!email) {
      setError('Email wajib diisi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Masukkan email yang valid untuk mengatur ulang kata sandi.');
      return;
    }
    setError(undefined);
    setIsSubmitting(true);
    try {
      const { error: requestError } = await supabase.auth.resetPasswordForEmail(email);
      if (requestError) throw requestError;
      Alert.alert(
        'Periksa email Anda',
        'Jika email terdaftar, tautan untuk mengatur ulang kata sandi akan segera dikirim.',
      );
    } catch (requestError: unknown) {
      setError(friendlyAuthError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <AuthHeader showBack onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined}
        style={styles.flex}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scroll,
            {
              minHeight: Math.max(0, windowHeight - 52 - insets.top),
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator
          alwaysBounceVertical
        >
          <Text allowFontScaling={false} style={styles.title}>Atur ulang kata sandi</Text>
          <Text allowFontScaling={false} style={styles.subtitle}>
            Masukkan email terdaftar untuk menerima tautan pengaturan ulang kata sandi.
          </Text>
          <AuthTextField label="Email" value={target}
            placeholder="nama@email.com" keyboardType="email-address" autoCapitalize="none"
            onChangeText={(value) => { setTarget(value); setError(undefined); }}
            error={error} />
          <AuthPrimaryButton label="Kirim Tautan Reset" onPress={submit}
            reduceMotion={reduceMotion} loading={isSubmitting} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  flex: { flex: 1 },
  scrollView: { flex: 1, minHeight: 0 },
  scroll: { flexGrow: 1, paddingHorizontal: authSpacing.horizontal, paddingTop: 12 },
  title: { fontFamily: fontFamilies.extraBold, fontSize: 24, lineHeight: 30, letterSpacing: -0.7, color: colors.ink },
  subtitle: { marginTop: 5, fontFamily: fontFamilies.regular, fontSize: 13.5, lineHeight: 20, color: colors.secondary },
});
