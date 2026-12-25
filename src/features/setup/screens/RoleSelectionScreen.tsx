import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import type { RootStackParamList } from '../../../navigation/types';
import { roleOptions } from '../data/setupOptions';
import { RoleChoiceCard } from '../components/RoleChoiceCard';
import { SetupHeader } from '../components/SetupHeader';
import { SetupPrimaryButton } from '../components/SetupPrimaryButton';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useRoleSelection } from '../hooks/useRoleSelection';
import { getSelectedRole, saveSelectedRole } from '../storage/setupStorage';
import { setupColors as colors, setupSpacing } from '../theme';
import type { SetupRole } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'RoleSelection'>;

export function RoleSelectionScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const initialRole = route.params?.initialRole;
  const [isRestoringRole, setIsRestoringRole] = useState(initialRole === undefined);
  const userSelectedRole = useRef(false);
  const onContinue = useCallback(
    async (role: SetupRole) => {
      try {
        await saveSelectedRole(role);
        navigation.navigate('GpsPermission', { role });
      } catch (error: unknown) {
        console.error('Unable to save the selected account role.', error);
        Alert.alert('Peran belum tersimpan', 'Silakan coba lagi untuk melanjutkan.');
      }
    },
    [navigation],
  );
  const selection = useRoleSelection(initialRole, onContinue);
  const { role, selectRole, continueToLocation } = selection;

  useEffect(() => {
    if (initialRole) return;

    let active = true;
    getSelectedRole()
      .then((savedRole) => {
        if (!active) return;
        if (savedRole && !userSelectedRole.current) selectRole(savedRole);
        setIsRestoringRole(false);
      })
      .catch((error: unknown) => {
        console.error('Unable to restore the selected account role.', error);
        if (!active) return;
        setIsRestoringRole(false);
        Alert.alert('Peran belum dimuat', 'Pilih kembali peran Anda untuk melanjutkan.');
      });

    return () => {
      active = false;
    };
  }, [initialRole, selectRole]);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SetupHeader step={1} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator
      >
        <Text allowFontScaling={false} style={styles.title}>Pilih peran Anda{'\n'}di BEMOL</Text>
        <Text allowFontScaling={false} style={styles.subtitle}>
          Tampilan dan fitur aplikasi akan disesuaikan dengan kebutuhan Anda.
        </Text>
        <View style={styles.cards}>
          {roleOptions.map((option) => (
            <RoleChoiceCard
              key={option.role}
              item={option}
              selected={role === option.role}
              reduceMotion={reduceMotion}
              onPress={() => {
                userSelectedRole.current = true;
                selectRole(option.role);
              }}
            />
          ))}
        </View>
        <Text allowFontScaling={false} style={styles.note}>
          Tenang, Anda tetap bisa beralih mode kapan saja lewat halaman Profil.
        </Text>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <SetupPrimaryButton
          label="Lanjutkan"
          onPress={continueToLocation}
          reduceMotion={reduceMotion}
          loading={isRestoringRole}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  scrollView: { flex: 1, minHeight: 0 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: setupSpacing.horizontal,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontFamily: fontFamilies.extraBold,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.7,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.secondary,
  },
  cards: { marginTop: 18, gap: 12 },
  note: {
    marginTop: 14,
    fontFamily: fontFamilies.regular,
    fontSize: 11.5,
    lineHeight: 17,
    color: colors.muted,
  },
  footer: {
    paddingHorizontal: setupSpacing.horizontal,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.canvas,
  },
});
