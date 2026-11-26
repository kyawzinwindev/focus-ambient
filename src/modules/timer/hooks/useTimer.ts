import { useState } from 'react';

import type { UseTimerResult } from '../types';

const DEFAULT_DURATION_SECONDS = 25 * 60;

/** Placeholder: real countdown logic to be implemented. */
export function useTimer(initialSeconds: number = DEFAULT_DURATION_SECONDS): UseTimerResult {
  const [durationSeconds, setDurationSeconds] = useState(initialSeconds);

  return {
    status: 'idle',
    durationSeconds,
    remainingSeconds: durationSeconds,
    progress: 0,
    start: () => {},
    pause: () => {},
    reset: () => {},
    setDuration: setDurationSeconds,
  };
}
