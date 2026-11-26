import { createMMKV } from 'react-native-mmkv';

import type { ThemeName } from '@/core/theme/colors';

export const storage = createMMKV({ id: 'focus-ambient' });

export const STORAGE_KEYS = {
  preferences: 'user.preferences',
  theme: 'user.theme',
  unlockedSoundIds: 'sounds.unlockedIds',
} as const;

export interface UserPreferences {
  /** Default focus session length in minutes. */
  focusMinutes: number;
  keepScreenAwake: boolean;
  hapticsEnabled: boolean;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  focusMinutes: 25,
  keepScreenAwake: true,
  hapticsEnabled: true,
};

function getJSON<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (raw === undefined) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setJSON<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

export const preferencesStorage = {
  get: (): UserPreferences => ({
    ...DEFAULT_PREFERENCES,
    ...getJSON<Partial<UserPreferences>>(STORAGE_KEYS.preferences, {}),
  }),
  set: (prefs: Partial<UserPreferences>): void =>
    setJSON(STORAGE_KEYS.preferences, { ...preferencesStorage.get(), ...prefs }),
};

export const themeStorage = {
  get: (): ThemeName => (storage.getString(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark'),
  set: (theme: ThemeName): void => storage.set(STORAGE_KEYS.theme, theme),
};

export const unlockedSoundsStorage = {
  get: (): string[] => getJSON<string[]>(STORAGE_KEYS.unlockedSoundIds, []),
  unlock: (soundId: string): void => {
    const current = unlockedSoundsStorage.get();
    if (!current.includes(soundId)) setJSON(STORAGE_KEYS.unlockedSoundIds, [...current, soundId]);
  },
  isUnlocked: (soundId: string): boolean => unlockedSoundsStorage.get().includes(soundId),
};
