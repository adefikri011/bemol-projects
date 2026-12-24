import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { MapPin, Search, ShieldCheck, Wrench } from 'lucide-react-native';

import { Button, Card, Input, StatusPill, Toggle } from './src/components';
import { colors, spacing, tabularNums, typography } from './src/theme';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [bengkelBuka, setBengkelBuka] = useState(true);
  const [siagaDerek, setSiagaDerek] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" backgroundColor={colors.canvas} />
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Uji Design System */}
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <Text style={styles.brandText}>BEMOL</Text>
              <View style={styles.brandDot} />
            </View>
            <StatusPill label="UI Kit Fase 1" tone="accent" />
          </View>

          <Text style={styles.subtitle}>
            Verifikasi token warna, font Plus Jakarta Sans, angka tabular, dan
            komponen inti.
          </Text>

          {/* Pencarian */}
          <Input
            label="Cari Bengkel Konvensional"
            placeholder="Ganti oli, aki 12V, ban bocor, tune up..."
            value={query}
            onChangeText={setQuery}
            leftIcon={<Search size={18} color={colors.textMuted} />}
            containerStyle={styles.section}
          />

          {/* Contoh Kartu Kontras Obsidian (Pratinjau Mode Mitra 03.1) */}
          <Card variant="obsidian" style={styles.section}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.obsidianTitle}>Status Operasional Mitra</Text>
                <Text style={styles.obsidianSub}>
                  Sinkron otomatis ke direktori pemilik kendaraan
                </Text>
              </View>
              <StatusPill
                label={bengkelBuka ? 'Buka' : 'Tutup'}
                tone={bengkelBuka ? 'success' : 'danger'}
              />
            </View>

            <View style={styles.dividerDark} />

            <View style={styles.toggleRow}>
              <Text style={styles.obsidianLabel}>Bengkel Buka</Text>
              <Toggle
                value={bengkelBuka}
                onValueChange={setBengkelBuka}
                accessibilityLabel="Status Bengkel Buka"
              />
            </View>

            <View style={[styles.toggleRow, { marginTop: spacing.sm }]}>
              <Text style={styles.obsidianLabel}>Siaga Derek / Darurat</Text>
              <Toggle
                value={siagaDerek}
                onValueChange={setSiagaDerek}
                accessibilityLabel="Status Siaga Derek"
              />
            </View>
          </Card>

          {/* Contoh Kartu Bengkel Terverifikasi (Tanpa Bintang, Tarif Transparan) */}
          <Card style={styles.section}>
            <View style={styles.rowBetween}>
              <StatusPill
                label="Terverifikasi Admin"
                tone="success"
                icon={<ShieldCheck size={13} color={colors.successText} />}
              />
              <Text style={styles.distanceText}>1,4 km</Text>
            </View>

            <Text style={styles.workshopName}>Bengkel Karya Mandiri Motor</Text>
            <View style={styles.metaRow}>
              <MapPin size={14} color={colors.textMuted} />
              <Text style={styles.metaText}>
                Jl. Soekarno-Hatta No. 142 · 08.00–20.00 WIB
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.captionMuted}>Kisaran Servis Berkala</Text>
                <Text style={styles.priceText}>Rp150.000 – Rp350.000</Text>
              </View>
              <StatusPill label="Bensin & Diesel" tone="neutral" />
            </View>

            <View style={styles.buttonRow}>
              <Button
                label="Panggil Darurat"
                variant="primary"
                leftIcon={<Wrench size={16} color={colors.textPrimary} />}
                style={{ flex: 1 }}
                onPress={() => {}}
              />
              <Button
                label="Detail"
                variant="secondary"
                onPress={() => {}}
              />
            </View>
          </Card>

          {/* Uji Metrik Objektif (Tabular Numbers, Tanpa Star Rating) */}
          <View style={styles.kpiGrid}>
            <Card variant="mini" style={styles.kpiCard}>
              <Text style={styles.captionMuted}>Bantuan Selesai</Text>
              <Text style={styles.kpiValue}>128</Text>
            </Card>
            <Card variant="mini" style={styles.kpiCard}>
              <Text style={styles.captionMuted}>Respons Rata-rata</Text>
              <Text style={styles.kpiValue}>7 mnt</Text>
            </Card>
            <Card variant="mini" style={styles.kpiCard}>
              <Text style={styles.captionMuted}>Diterima</Text>
              <Text style={styles.kpiValue}>96%</Text>
            </Card>
          </View>

          {/* Uji Varian Tombol */}
          <View style={styles.buttonStack}>
            <Button label="Mulai Bantuan Darurat" variant="primary" fullWidth />
            <Button label="Masuk Mode Mitra" variant="obsidian" fullWidth />
            <Button label="Tolak Permintaan" variant="danger" fullWidth />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  container: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  brandText: {
    ...typography.h1,
    color: colors.obsidian,
    letterSpacing: -0.8,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: 9999,
    backgroundColor: colors.accent,
    marginLeft: 3,
    marginBottom: 6,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.xs,
  },
  obsidianTitle: {
    ...typography.h3,
    color: colors.textOnObsidian,
  },
  obsidianSub: {
    ...typography.caption,
    color: colors.textOnObsidianMuted,
    marginTop: 2,
  },
  obsidianLabel: {
    ...typography.bodyMedium,
    color: colors.textOnObsidian,
  },
  dividerDark: {
    height: 1,
    backgroundColor: colors.borderObsidian,
    marginVertical: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distanceText: {
    ...typography.monoMetric,
    color: colors.textSecondary,
  },
  workshopName: {
    ...typography.h2,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  metaText: {
    ...typography.caption,
    color: colors.textSecondary,
    ...tabularNums,
  },
  captionMuted: {
    ...typography.caption,
    color: colors.textMuted,
  },
  priceText: {
    ...typography.bodySemiBold,
    color: colors.textPrimary,
    ...tabularNums,
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  kpiGrid: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  kpiCard: {
    flex: 1,
  },
  kpiValue: {
    ...typography.kpi,
    color: colors.textPrimary,
    marginTop: 4,
  },
  buttonStack: {
    gap: spacing.xs,
  },
});