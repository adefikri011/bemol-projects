import type { ImageSourcePropType } from 'react-native';

import { onboardingColors } from '../theme';
import type { OnboardingSlideItem } from '../types';

export const onboardingSlides = [
  {
    id: 'bengkel',
    kicker: '01 · BENGKEL TERVERIFIKASI',
    kickerColor: onboardingColors.kickerGreen,
    title: 'Bengkel Terverifikasi\ndi Sekitarmu',
    subtitle:
      'Temukan bengkel mobil & motor konvensional terpercaya dengan lokasi akurat tanpa ulasan manipulatif.',
    image: require('../../../../assets/images/onboarding-01-bengkel.png') as ImageSourcePropType,
  },
  {
    id: 'derek',
    kicker: '02 · BANTUAN DARURAT 24/7',
    kickerColor: onboardingColors.ink,
    title: 'Bantuan Jalan &\nDerek Siaga 24 Jam',
    subtitle:
      'Mogok, aki 12V soak, atau ban bocor? Panggil armada darurat terdekat dan pantau posisinya langsung.',
    image: require('../../../../assets/images/onboarding-02-derek.png') as ImageSourcePropType,
  },
  {
    id: 'rawat',
    kicker: '03 · GARASI & PANDUAN RESMI',
    kickerColor: onboardingColors.accent,
    kickerRing: true,
    title: 'Rawat, Lacak &\nPanduan Resmi',
    subtitle:
      'Catat riwayat servis, rekam perjalanan secara privat, dan akses panduan perawatan sesuai kendaraanmu.',
    image: require('../../../../assets/images/onboarding-03-rawat.png') as ImageSourcePropType,
  },
] satisfies OnboardingSlideItem[];
