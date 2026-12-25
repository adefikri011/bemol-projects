import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import type { RootStackParamList } from '../../../navigation/types';
import { authColors as colors, authSpacing } from '../theme';
import { AuthHeader } from '../components/AuthHeader';
import { OtpCodeInput } from '../components/OtpCodeInput';
import { AuthPrimaryButton } from '../components/AuthPrimaryButton';
import { useOtpInput } from '../hooks/useOtpInput';
import { saveAuthSession } from '../storage/authSessionStorage';
import { saveSelectedRole } from '../../setup/storage/setupStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;

export function OtpVerificationScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => { if (active) setReduceMotion(enabled); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);
  const otp = useOtpInput(async (code) => {
    if (route.params?.flow === 'register') {
      try {
        await saveAuthSession('owner');
        await saveSelectedRole('owner');
        navigation.replace('RoleSelection', { initialRole: 'owner' });
      } catch (error: unknown) {
        console.error('Unable to create the local account session.', error);
        Alert.alert('Pendaftaran belum selesai', 'Silakan coba verifikasi kembali.');
      }
      return;
    }
    Alert.alert('Kode diterima', `Kode ${code} valid secara lokal.`);
  });
  const complete = digitsCount(otp.digits) === 6;
  const target = route.params?.target ?? 'email atau WhatsApp terdaftar';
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
          <View style={styles.hero}>
            <Image
              source={require('../../../../assets/images/auth-security-otp.png')}
              resizeMode="contain"
              style={styles.heroImage}
              accessibilityLabel="Ilustrasi keamanan kode verifikasi"
            />
          </View>
          <Text allowFontScaling={false} style={styles.title}>Masukkan kode verifikasi</Text>
          <Text allowFontScaling={false} style={styles.subtitle}>
            Kode dikirim ke <Text allowFontScaling={false} style={styles.target}>{target}</Text>
          </Text>
          <OtpCodeInput digits={otp.digits} refs={otp.refs} setDigit={otp.setDigit} backspace={otp.backspace} />
          <View style={styles.resendRow}>
            <Text allowFontScaling={false} style={styles.resendPrompt}>Belum menerima kode? </Text>
            {otp.seconds > 0 ? (
              <Text allowFontScaling={false} style={styles.countdown}>
                Kirim ulang ({formatCountdown(otp.seconds)})
              </Text>
            ) : (
              <Pressable onPress={otp.resend}><Text allowFontScaling={false} style={styles.resendLink}>Kirim ulang</Text></Pressable>
            )}
          </View>
          <AuthPrimaryButton label="Verifikasi & Lanjutkan" onPress={otp.verify}
            reduceMotion={reduceMotion} disabled={!complete} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function digitsCount(digits: string[]) {
  return digits.filter(Boolean).length;
}
function formatCountdown(seconds: number) {
  return `00:${seconds.toString().padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  flex: { flex: 1 },
  scrollView: { flex: 1, minHeight: 0 },
  scroll: { flexGrow: 1, paddingHorizontal: authSpacing.horizontal, paddingTop: 8 },
  hero: { height: 180, alignItems: 'center', justifyContent: 'center', marginHorizontal: -authSpacing.horizontal },
  heroImage: { width: '78%', height: 180, borderRadius: 18 },
  title: { fontFamily: fontFamilies.extraBold, fontSize: 24, lineHeight: 30, letterSpacing: -0.7, color: colors.ink },
  subtitle: { marginTop: 5, fontFamily: fontFamilies.regular, fontSize: 13.5, lineHeight: 20, color: colors.secondary },
  target: { fontFamily: fontFamilies.bold, color: colors.ink },
  resendRow: { marginTop: 20, flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
  resendPrompt: { fontFamily: fontFamilies.regular, fontSize: 13, color: colors.secondary },
  countdown: { fontFamily: fontFamilies.medium, fontSize: 13, color: colors.muted },
  resendLink: { fontFamily: fontFamilies.bold, fontSize: 13, color: colors.ink },
});
