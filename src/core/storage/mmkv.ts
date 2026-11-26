import { createMMKV, type MMKV } from 'react-native-mmkv';

/** Singleton MMKV instance for the whole app. */
export const storage: MMKV = createMMKV({ id: 'focus-ambient-storage' });

export interface TimerDurations {
  focus: number;
  shortBreak: number;
  longBreak: number;
}

/** Default durations, in minutes. */
const DEFAULT_TIMER_DURATIONS: TimerDurations = { focus: 25, shortBreak: 5, longBreak: 15 };

const KEYS = {
  timerDurations: 'timer.durations',
  sessionsDate: 'sessions.date',
  sessionsCount: 'sessions.count',
  unlockedSoundIds: 'sounds.unlockedIds',
} as const;

function readJSON<T>(key: string): T | undefined {
  const raw = storage.getString(key);
  if (raw === undefined) return undefined;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

/** Today's local date as `YYYY-MM-DD`. */
function todayString(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function getTimerDurations(): TimerDurations {
  return { ...DEFAULT_TIMER_DURATIONS, ...readJSON<Partial<TimerDurations>>(KEYS.timerDurations) };
}

export function setTimerDurations(durations: TimerDurations): void {
  storage.set(KEYS.timerDurations, JSON.stringify(durations));
}

export function getCompletedSessionsToday(): number {
  if (storage.getString(KEYS.sessionsDate) !== todayString()) return 0;
  return storage.getNumber(KEYS.sessionsCount) ?? 0;
}

export function incrementCompletedSessionsToday(): number {
  const next = getCompletedSessionsToday() + 1;
  storage.set(KEYS.sessionsDate, todayString());
  storage.set(KEYS.sessionsCount, next);
  return next;
}

export function getUnlockedSoundIds(): string[] {
  const ids = readJSON<unknown>(KEYS.unlockedSoundIds);
  return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
}

export function unlockSoundId(id: string): string[] {
  const current = getUnlockedSoundIds();
  if (current.includes(id)) return current;
  const updated = [...current, id];
  storage.set(KEYS.unlockedSoundIds, JSON.stringify(updated));
  return updated;
}
