import type { SoundId, TrackState, UseAudioMixerResult } from '../types';

const initialTracks: Record<SoundId, TrackState> = {
  rain: { id: 'rain', isPlaying: false, volume: 0.5 },
  fireplace: { id: 'fireplace', isPlaying: false, volume: 0.5 },
  wind: { id: 'wind', isPlaying: false, volume: 0.5 },
  cafe: { id: 'cafe', isPlaying: false, volume: 0.5 },
  ocean: { id: 'ocean', isPlaying: false, volume: 0.5 },
};

/** Placeholder: multi-track looping playback via expo-av to be implemented. */
export function useAudioMixer(): UseAudioMixerResult {
  return {
    tracks: initialTracks,
    toggle: () => {},
    setVolume: () => {},
    stopAll: () => {},
  };
}
