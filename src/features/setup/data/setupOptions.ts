import type { CityOption, RoleOptionItem } from '../types';

export const roleOptions = [
  {
    role: 'owner',
    title: 'Pemilik Kendaraan',
    subtitle: 'Untuk pengendara mobil & motor konvensional.',
    features: ['Bengkel terverifikasi', 'Derek 24 jam', 'Garasi & panduan'],
    image: require('../../../../assets/images/auth-role-owner.png'),
  },
  {
    role: 'mitra',
    title: 'Mitra Bengkel',
    subtitle: 'Untuk pemilik bengkel atau penyedia armada derek.',
    features: ['Verifikasi resmi', 'Terima order derek', 'Kelola tarif'],
    image: require('../../../../assets/images/auth-role-mitra.png'),
  },
] satisfies RoleOptionItem[];

export const manualCities: CityOption[] = [
  { id: 'depok', label: 'Depok' },
  { id: 'jakarta-selatan', label: 'Jakarta Selatan' },
  { id: 'bogor', label: 'Bogor' },
  { id: 'bekasi', label: 'Bekasi' },
  { id: 'tangerang', label: 'Tangerang' },
  { id: 'bandung', label: 'Bandung' },
  { id: 'surabaya', label: 'Surabaya' },
];

export const gpsBenefits = [
  'Hanya aktif saat aplikasi digunakan',
  'Riwayat perjalanan tetap privat secara default',
] as const;
