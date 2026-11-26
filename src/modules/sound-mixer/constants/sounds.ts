import type { SoundMeta } from '../types';

/**
 * Metadata for the 5 ambient tracks (3 free, 2 premium).
 * NOTE: the .mp3 files must exist in assets/sounds/ (see README there),
 * otherwise Metro will fail to resolve these `require` calls.
 */
export const SOUNDS: readonly SoundMeta[] = [
  { id: 'rain', name: 'Rain', source: require('../../../../assets/sounds/rain.mp3'), isPremium: false },
  { id: 'fireplace', name: 'Fireplace', source: require('../../../../assets/sounds/fireplace.mp3'), isPremium: false },
  { id: 'wind', name: 'Wind', source: require('../../../../assets/sounds/wind.mp3'), isPremium: false },
  { id: 'cafe', name: 'Café', source: require('../../../../assets/sounds/cafe.mp3'), isPremium: true },
  { id: 'ocean', name: 'Ocean', source: require('../../../../assets/sounds/ocean.mp3'), isPremium: true },
] as const;

export const FREE_SOUND_IDS = SOUNDS.filter((s) => !s.isPremium).map((s) => s.id);
export const PREMIUM_SOUND_IDS = SOUNDS.filter((s) => s.isPremium).map((s) => s.id);
