export interface UseRewardedUnlockResult {
  isLoaded: boolean;
  /** Shows a rewarded ad; resolves true if the reward was earned. */
  unlock: (soundId: string) => Promise<boolean>;
}

/** Placeholder: rewarded ad flow to be implemented. */
export function useRewardedUnlock(): UseRewardedUnlockResult {
  return {
    isLoaded: false,
    unlock: async () => false,
  };
}
