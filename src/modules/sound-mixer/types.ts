import type { ImageSourcePropType } from 'react-native';

export type SoundId = 'rain' | 'fireplace' | 'wind' | 'cafe' | 'ocean';

export interface SoundMeta {
  id: SoundId;
  name: string;
  /** Bundled offline audio asset (result of `require`). */
  source: ImageSourcePropType;
  /** Premium sounds must be unlocked (e.g. via rewarded ad). */
  isPremium: boolean;
}

export interface TrackState {
  id: SoundId;
  isPlaying: boolean;
  /** 0..1 */
  volume: number;
}

export interface UseAudioMixerResult {
  tracks: Record<SoundId, TrackState>;
  toggle: (id: SoundId) => void;
  setVolume: (id: SoundId, volume: number) => void;
  stopAll: () => void;
}
