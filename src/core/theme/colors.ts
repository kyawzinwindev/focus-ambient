/** High-contrast, minimalist, dark-first color tokens. */
export const COLORS = {
  background: '#09090B',
  surface: '#141417',
  surfaceHighlight: '#1E1E24',
  border: '#27272A',
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  accentFocus: '#10B981',
  accentBreak: '#38BDF8',
  danger: '#EF4444',
} as const;

export type ColorToken = keyof typeof COLORS;
