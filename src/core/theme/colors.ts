/** High-contrast, dark-first minimalist palette tokens. */
export const colors = {
  background: '#0A0A0B',
  surface: '#141416',
  surfaceElevated: '#1D1D21',
  border: '#2A2A30',
  textPrimary: '#F5F5F7',
  textSecondary: '#A1A1AA',
  textMuted: '#6B6B73',
  accent: '#7C9CFF',
  accentMuted: '#2B3558',
  success: '#4ADE80',
  danger: '#F87171',
  locked: '#FBBF24',
} as const;

export type ColorToken = keyof typeof colors;
export type ThemeName = 'dark' | 'light';
