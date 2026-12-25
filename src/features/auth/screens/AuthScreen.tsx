import React, { useCallback, useEffect, useState } from 'react';
import {
  AccessibilityInfo, Alert, KeyboardAvoidingView, Platform, Pressable,
  ScrollView, StatusBar, StyleSheet, Text, View, Image, useWindowDimensions,
} from 'react-native';
import { Mail, Smartphone, UserRound } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import type { RootStackParamList } from '../../../navigation/types';
import { authColors as colors, authSpacing } from '../theme';
import { AuthHeader } from '../components/AuthHeader';
import { AuthTextField } from '../components/AuthTextField';
import { AuthPrimaryButton } from '../components/AuthPrimaryButton';
import { SocialAuthButton } from '../components/SocialAuthButton';
import { useLoginForm } from '../hooks/useLoginForm';
import { useRegisterForm } from '../hooks/useRegisterForm';
import type { AuthTab } from '../types';
import { getAuthSession, saveAuthSession } from '../storage/authSessionStorage';
import {
  getSelectedRole,
  hasCompletedInitialSetup,
  saveSelectedRole,
} from '../../setup/storage/setupStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export function AuthScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [tab, setTab] = useState<AuthTab>('login');
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => { if (active) setReduceMotion(enabled); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const loginSubmit = useCallback(async () => {
    try {
      const [session, setupComplete, selectedRole] = await Promise.all([
        getAuthSession(),
        hasCompletedInitialSetup(),
        getSelectedRole(),
      ]);
      const role = selectedRole ?? session?.role ?? 'owner';
      await saveAuthSession(role);
      await saveSelectedRole(role);
      if (setupComplete) {
        navigation.replace(role === 'owner' ? 'OwnerHome' : 'MitraHome');
      } else {
        navigation.replace('RoleSelection', { initialRole: role });
      }
    } catch (error: unknown) {
      console.error('Unable to complete local login.', error);
      Alert.alert('Belum bisa masuk', 'Terjadi kendala saat menyiapkan akun. Silakan coba lagi.');
    }
  }, [navigation]);
  const registerSubmit = useCallback((state: { phone: string }) => {
    navigation.navigate('OtpVerification', {
      target: `+62 ${state.phone}`,
      flow: 'register',
    });
  }, [navigation]);
  const login = useLoginForm(loginSubmit);
  const register = useRegisterForm(registerSubmit);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <AuthHeader />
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
              paddingBottom: Math.max(insets.bottom, 20),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator
          alwaysBounceVertical
        >
          <View style={styles.hero}>
            <Image
              source={require('../../../../assets/images/auth-login-key.png')}
              resizeMode="contain"
              style={styles.heroImage}
              accessibilityLabel={
                tab === 'login'
                  ? 'Ilustrasi keamanan akun BEMOL'
                  : 'Ilustrasi akun BEMOL'
              }
            />
          </View>
          <Text allowFontScaling={false} style={styles.title}>
            {tab === 'login' ? 'Masuk ke BEMOL' : 'Buat akun BEMOL'}
          </Text>
          <Text allowFontScaling={false} style={styles.subtitle}>
            {tab === 'login'
              ? 'Masuk untuk menyimpan bengkel & kelola profil.'
              : 'Lengkapi data untuk mulai menggunakan BEMOL.'}
          </Text>
          {tab === 'login' ? (
            <View>
              <View style={styles.loginMethods}>
                {(['phone', 'email'] as const).map((method) => (
                  <Pressable
                    key={method}
                    onPress={() => setLoginMethod(method)}
                    style={[styles.method, loginMethod === method && styles.methodActive]}
                  >
                    <Text allowFontScaling={false} style={[styles.methodText, loginMethod === method && styles.methodTextActive]}>
                      {method === 'phone' ? 'Nomor HP' : 'Email'}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {loginMethod === 'phone' ? (
                <AuthTextField
                  label="Nomor HP"
                  value={login.values.identifier}
                  placeholder="+62 812-3456-7890"
                  keyboardType="phone-pad"
                  onChangeText={(value) => login.setValue('identifier', value)}
                  error={login.errors.identifier}
                  leading={
                    <View style={styles.phonePrefix}>
                      <Smartphone size={16} color={colors.secondary} />
                    </View>
                  }
                />
              ) : (
                <AuthTextField
                  label="Email"
                  value={login.values.identifier}
                  placeholder="nama@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={(value) => login.setValue('identifier', value)}
                  error={login.errors.identifier}
                  leading={<Mail size={17} color={colors.secondary} />}
                />
              )}
              <AuthTextField
                label="Kata Sandi"
                value={login.values.password}
                placeholder="Masukkan kata sandi"
                onChangeText={(value) => login.setValue('password', value)}
                error={login.errors.password}
                secureTextEntry
                password
              />
              <AuthPrimaryButton label="Lanjutkan" onPress={login.submit} reduceMotion={reduceMotion} />
              <View style={styles.dividerRow}>
                <View style={styles.line} /><Text allowFontScaling={false} style={styles.or}>atau</Text><View style={styles.line} />
              </View>
              <SocialAuthButton label="Lanjutkan dengan Google" onPress={() => Alert.alert('Google', 'Tombol Google siap dihubungkan.')} />
              <View style={styles.promptRow}>
                <Text allowFontScaling={false} style={styles.prompt}>Belum punya akun? </Text>
                <Pressable onPress={() => setTab('register')}>
                  <Text allowFontScaling={false} style={styles.promptLink}>Daftar sekarang</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View>
              <AuthTextField
                label="Nama Lengkap"
                value={register.values.name} placeholder="Contoh: Budi Santoso"
                onChangeText={(value) => register.setValue('name', value)} error={register.errors.name}
                leading={<UserRound size={18} color={colors.secondary} />} />
              <AuthTextField label="Nomor WhatsApp" value={register.values.phone}
                placeholder="812 3456 7890" keyboardType="phone-pad"
                onChangeText={(value) => register.setValue('phone', value)} error={register.errors.phone}
                leading={
                  <View style={styles.phonePrefix}>
                    <Smartphone size={16} color={colors.secondary} />
                    <Text allowFontScaling={false} style={styles.prefix}>+62</Text>
                  </View>
                } />
              <AuthTextField label="Email" value={register.values.email}
                placeholder="nama@email.com" keyboardType="email-address" autoCapitalize="none"
                onChangeText={(value) => register.setValue('email', value)} error={register.errors.email}
                leading={<Mail size={18} color={colors.secondary} />} />
              <AuthTextField label="Kata Sandi" value={register.values.password}
                placeholder="Minimal 8 karakter" onChangeText={(value) => register.setValue('password', value)}
                error={register.errors.password} secureTextEntry password />
              <View style={styles.strengthRow}>
                {[1, 2, 3].map((segment) => (
                  <View key={segment} style={[styles.strengthSegment, register.strength >= segment ? styles.strengthActive : null]} />
                ))}
                <Text allowFontScaling={false} style={styles.strengthLabel}>
                  {register.strength === 0 ? 'Lemah' : register.strength < 3 ? 'Cukup' : 'Kuat'}
                </Text>
              </View>
              <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: register.values.acceptedTerms }}
                onPress={() => register.setValue('acceptedTerms', !register.values.acceptedTerms)} style={styles.checkboxRow}>
                <View style={[styles.checkbox, register.values.acceptedTerms && styles.checkboxActive]}>
                  {register.values.acceptedTerms && <Text allowFontScaling={false} style={styles.check}>✓</Text>}
                </View>
                <Text allowFontScaling={false} style={styles.agreement}>Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi BEMOL.</Text>
              </Pressable>
              {!!register.errors.acceptedTerms && <Text allowFontScaling={false} style={styles.error}>{register.errors.acceptedTerms}</Text>}
              <AuthPrimaryButton label="Daftar Sekarang"
                onPress={register.submit} reduceMotion={reduceMotion} />
              <View style={styles.dividerRow}>
                <View style={styles.line} /><Text allowFontScaling={false} style={styles.or}>atau</Text><View style={styles.line} />
              </View>
              <SocialAuthButton label="Daftar dengan Google" onPress={() => Alert.alert('Google', 'Tombol Google siap dihubungkan.')} />
              <View style={styles.promptRow}>
                <Text allowFontScaling={false} style={styles.prompt}>Sudah punya akun? </Text>
                <Pressable onPress={() => setTab('login')}><Text allowFontScaling={false} style={styles.promptLink}>Masuk</Text></Pressable>
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  flex: { flex: 1 },
  scrollView: { flex: 1, minHeight: 0 },
  scroll: { flexGrow: 1, paddingHorizontal: authSpacing.horizontal },
  hero: { height: 104, alignItems: 'center', justifyContent: 'center', marginTop: -6 },
  heroImage: { width: 150, height: 104 },
  title: { marginTop: 2, fontFamily: fontFamilies.extraBold, fontSize: 22, lineHeight: 28, letterSpacing: -0.7, textAlign: 'center', color: colors.ink },
  subtitle: { marginTop: 3, fontFamily: fontFamilies.regular, fontSize: 12.5, lineHeight: 18, textAlign: 'center', color: colors.secondary },
  loginMethods: { height: 42, marginTop: 14, padding: 4, borderRadius: 999, backgroundColor: '#ECECE6', flexDirection: 'row' },
  method: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  methodActive: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  methodText: { fontFamily: fontFamilies.semiBold, fontSize: 12.5, color: colors.muted },
  methodTextActive: { color: colors.ink },
  inlineLink: { fontFamily: fontFamilies.semiBold, fontSize: 13, color: colors.ink },
  dividerRow: { height: 44, flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  or: { marginHorizontal: 12, fontFamily: fontFamilies.regular, fontSize: 12.5, color: colors.muted },
  promptRow: { marginTop: 14, flexDirection: 'row', justifyContent: 'center' },
  prompt: { fontFamily: fontFamilies.regular, fontSize: 13, color: colors.secondary },
  promptLink: { fontFamily: fontFamilies.semiBold, fontSize: 13, color: colors.ink },
  phonePrefix: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  prefix: { fontFamily: fontFamilies.medium, fontSize: 13, color: colors.secondary },
  strengthRow: { height: 26, alignItems: 'center', flexDirection: 'row', gap: 5 },
  strengthSegment: { width: 42, height: 3, borderRadius: 999, backgroundColor: colors.border },
  strengthActive: { backgroundColor: colors.ink },
  strengthLabel: { marginLeft: 5, fontFamily: fontFamilies.medium, fontSize: 11, color: colors.secondary },
  checkboxRow: { marginTop: 8, flexDirection: 'row', alignItems: 'flex-start' },
  checkbox: { width: 20, height: 20, borderRadius: 6, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { borderWidth: 0, backgroundColor: colors.ink },
  check: { fontFamily: fontFamilies.bold, fontSize: 13, color: colors.accent },
  agreement: { flex: 1, marginLeft: 10, fontFamily: fontFamilies.regular, fontSize: 12.5, lineHeight: 19, color: colors.secondary },
  error: { marginTop: 4, fontFamily: fontFamilies.medium, fontSize: 12, color: colors.danger },
});
