import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MapPin, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamilies } from '../../../theme';
import { manualCities } from '../data/setupOptions';
import { setupColors as colors, setupRadius, setupSpacing } from '../theme';

export function ManualCitySheet({
  visible,
  onClose,
  onSelectCity,
  onLater,
}: {
  visible: boolean;
  onClose: () => void;
  onSelectCity: (city: string) => void;
  onLater: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable accessibilityLabel="Tutup pilihan kota" style={styles.scrim} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 24) }]}>
          <View style={styles.handle} />
          <View style={styles.headingRow}>
            <View style={styles.headingCopy}>
              <Text allowFontScaling={false} style={styles.title}>Pilih kota Anda</Text>
              <Text allowFontScaling={false} style={styles.subtitle}>Atur lokasi awal secara manual.</Text>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Tutup" onPress={onClose} hitSlop={8} style={styles.close}>
              <X size={20} color={colors.secondary} />
            </Pressable>
          </View>
          <ScrollView style={styles.cityList} keyboardShouldPersistTaps="handled">
            {manualCities.map((city) => (
              <Pressable key={city.id} accessibilityRole="button" onPress={() => onSelectCity(city.label)} style={styles.cityRow}>
                <MapPin size={17} color={colors.muted} />
                <Text allowFontScaling={false} style={styles.cityLabel}>{city.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable accessibilityRole="button" onPress={onLater} style={styles.laterButton}>
            <Text allowFontScaling={false} style={styles.laterText}>Atur Nanti</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.overlay },
  scrim: { ...StyleSheet.absoluteFill },
  sheet: {
    maxHeight: '78%',
    paddingTop: 10,
    paddingHorizontal: setupSpacing.horizontal,
    paddingBottom: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.canvas,
  },
  handle: { width: 38, height: 4, marginBottom: 18, alignSelf: 'center', borderRadius: 99, backgroundColor: colors.border },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headingCopy: { flex: 1 },
  title: { fontFamily: fontFamilies.bold, fontSize: 20, lineHeight: 26, color: colors.ink },
  subtitle: { marginTop: 3, fontFamily: fontFamilies.regular, fontSize: 13, lineHeight: 19, color: colors.secondary },
  close: { width: 40, height: 40, borderRadius: setupRadius.pill, alignItems: 'center', justifyContent: 'center' },
  cityList: { flexGrow: 0, marginTop: 12 },
  cityRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  cityLabel: { flex: 1, fontFamily: fontFamilies.medium, fontSize: 14, color: colors.ink },
  laterButton: { minHeight: 44, marginTop: 8, alignItems: 'center', justifyContent: 'center' },
  laterText: { fontFamily: fontFamilies.semiBold, fontSize: 13.5, color: colors.secondary },
});
