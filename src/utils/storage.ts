import { TRYOUT_DURATION_SECONDS } from '../data/questions';
import type { QuizProgressState } from '../types/quiz';

export const STORAGE_KEY = 'pu_gacor_mister_jonas_3_progress_v1';

export function createInitialProgress(): QuizProgressState {
  return {
    version: 1,
    mode: 'cover',
    currentIndex: 0,
    answers: {},
    flagged: [],
    tableScratchpad: {},
    tryOutSubmitted: false,
    tryOutRemainingSeconds: TRYOUT_DURATION_SECONDS,
    tryOutStartedAt: null,
    lastSavedAt: Date.now(),
  };
}

export function loadProgress(): QuizProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<QuizProgressState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return createInitialProgress();
    }
    return {
      ...createInitialProgress(),
      ...parsed,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
      tableScratchpad:
        parsed.tableScratchpad && typeof parsed.tableScratchpad === 'object'
          ? parsed.tableScratchpad
          : {},
      currentIndex:
        typeof parsed.currentIndex === 'number' && parsed.currentIndex >= 0
          ? parsed.currentIndex
          : 0,
      tryOutRemainingSeconds:
        typeof parsed.tryOutRemainingSeconds === 'number' && parsed.tryOutRemainingSeconds >= 0
          ? parsed.tryOutRemainingSeconds
          : TRYOUT_DURATION_SECONDS,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: QuizProgressState): void {
  try {
    const payload: QuizProgressState = {
      ...state,
      lastSavedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Gracefully ignore storage quota or private-mode errors
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
