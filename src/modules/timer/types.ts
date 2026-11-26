export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerState {
  status: TimerStatus;
  /** Total session length in seconds. */
  durationSeconds: number;
  /** Remaining time in seconds. */
  remainingSeconds: number;
}

export interface UseTimerResult extends TimerState {
  start: () => void;
  pause: () => void;
  reset: () => void;
  setDuration: (seconds: number) => void;
  /** Progress from 0 (start) to 1 (done). */
  progress: number;
}
