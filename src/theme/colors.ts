export const colors = {
  // Permukaan & Latar Utama
  canvas: '#F6F6F3',
  obsidian: '#141416',
  surface: '#FFFFFF',
  surfaceSubtle: '#EFEFEA',

  // Garis & Pemisah
  border: '#E6E6E0',
  divider: '#ECECE8',
  borderObsidian: '#27272A',

  // Aksen Utama (WAJIB berpasangan dengan teks/ikon #141416 ONLY)
  accent: '#EEF224',
  accentPressed: '#DCE01C',

  // Teks
  textPrimary: '#141416',
  textSecondary: '#52525B',
  textMuted: '#6B7280',
  textOnObsidian: '#FFFFFF',
  textOnObsidianMuted: '#A1A1AA',

  // Semantik Status
  successText: '#15803D',
  successBg: '#E8F5E9',
  warningText: '#B45309',
  warningBg: '#FEF3C7',
  dangerText: '#DC2626',
  dangerBg: '#FEF2F2',
} as const;

export type ColorToken = keyof typeof colors;