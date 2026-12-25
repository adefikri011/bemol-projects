import React, { useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from 'react-native';
import { ShieldCheck, Eye } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import { useAuth } from '../../auth/context/AuthProvider';
import type { RootStackParamList } from '../../../navigation/types';
import { ManualCitySheet } from '../components/ManualCitySheet';
import { GpsHeroStage } from '../components/GpsHeroStage';
import { SetupHeader } from '../components/SetupHeader';
import { SetupPrimaryButton } from '../components/SetupPrimaryButton';
import { gpsBenefits } from '../data/setupOptions';
import { useLocationSetup } from '../hooks/useLocationSetup';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { setupColors as colors, setupSpacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'GpsPermission'>;

export function GpsPermissionScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const role = route.params.role;
  const { user, updateProfile } = useAuth();
  const reduceMotion = useReducedMotion();
  const finish = useCallback(
    (selectedRole: 'owner' | 'mitra') => {
      navigation.replace(selectedRole === 'owner' ? 'OwnerHome' : 'MitraHome');
    },
    [navigation],
  );
  const location = useLocationSetup(role, finish, user, updateProfile);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SetupHeader
        step={2}
        onBack={() => navigation.replace('RoleSelection', { initialRole: role })}
        onLater={() => location.setManualSheetVisible(true)}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator
      >
        <GpsHeroStage reduceMotion={reduceMotion} />
        <View style={styles.privacyRow}>
          <ShieldCheck size={15} color={colors.green} strokeWidth={2.2} />
          <Text allowFontScaling={false} style={styles.privacyLabel}>LOKASI AMAN & PRIVAT</Text>
        </View>
        <Text allowFontScaling={false} style={styles.title}>Aktifkan GPS untuk{'\n'}bantuan terdekat</Text>
        <Text allowFontScaling={false} style={styles.subtitle}>
          {role === 'owner'
            ? 'Lokasi membantu menemukan bengkel terverifikasi dan mengirim titik akurat saat darurat.'
            : 'Lokasi membantu memverifikasi titik bengkel dan menampilkan permintaan darurat di sekitar.'}
        </Text>
        <View style={styles.benefits}>
          {gpsBenefits.map((benefit, index) => {
            const Icon = index === 0 ? Eye : ShieldCheck;
            return (
              <View key={benefit} style={styles.benefitRow}>
                <Icon size={16} color={colors.muted} strokeWidth={1.8} />
                <Text allowFontScaling={false} style={styles.benefitText}>{benefit}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 18) }]}>
        <SetupPrimaryButton
          label="Aktifkan GPS Sekarang"
          onPress={location.requestGps}
          reduceMotion={reduceMotion}
          loading={location.isRequesting}
        />
        <Pressable
          accessibilityRole="link"
          hitSlop={6}
          onPress={() => location.setManualSheetVisible(true)}
          style={styles.manualLink}
        >
          <Text
            allowFontScaling={false}
            style={styles.manualLinkText}
          >
            Pilih kota secara manual
          </Text>
        </Pressable>
      </View>
      <ManualCitySheet
        visible={location.isManualSheetVisible}
        onClose={() => location.setManualSheetVisible(false)}
        onSelectCity={location.chooseCity}
        onLater={location.continueLater}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  scrollView: { flex: 1, minHeight: 0 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: setupSpacing.horizontal,
    paddingBottom: 18,
  },
  privacyRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  privacyLabel: {
    fontFamily: fontFamilies.bold,
    fontSize: 10.5,
    letterSpacing: 1,
    color: colors.green,
  },
  title: {
    marginTop: 8,
    fontFamily: fontFamilies.extraBold,
    fontSize: 25,
    lineHeight: 31,
    letterSpacing: -0.7,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 7,
    fontFamily: fontFamilies.regular,
    fontSize: 13.5,
    lineHeight: 21,
    color: colors.secondary,
  },
  benefits: { marginTop: 14, gap: 9 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  benefitText: { flex: 1, fontFamily: fontFamilies.medium, fontSize: 12.5, lineHeight: 18, color: colors.secondary },
  footer: {
    paddingHorizontal: setupSpacing.horizontal,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.canvas,
  },
  manualLink: {
    marginTop: 10,
    paddingVertical: 7,
    alignItems: 'center',
  },
  manualLinkText: {
    textAlign: 'center',
    fontFamily: fontFamilies.semiBold,
    fontSize: 13,
    color: colors.secondary,
  },
});
