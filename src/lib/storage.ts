import type { Level, StrandId } from '../content/types';
import type { CapstoneProgress } from './capstone';
import type { MasteryMap } from './mastery';
import type { PlacementAnswer, PlacementSession } from './placement';
import { emptyActivity, type Activity } from './review';

// Persistence layer. The app only talks to the functions below; to move to a
// different store (IndexedDB, a server), supply another StorageBackend.

export const STATE_VERSION = 1;
const KEY = 'bench-to-code:state';

export interface PlacementResult {
  completedAt: string;
  levels: Record<StrandId, Level>;
  answers: PlacementAnswer[];
}

export interface LessonProgress {
  completedAt: string;
  /** Result of the most recent run through the check questions. */
  checkCorrect: number;
  checkTotal: number;
  /** Every check answered correctly on the first try, on any run. */
  aced: boolean;
  challenge?: { correct: number; total: number };
}

export interface QuestionLogEntry {
  seen: number;
  lastSeen: string;
  lastOutcome: 'correct' | 'wrong' | 'idk';
}

export interface ExerciseProgress {
  /** The learner's latest code, restored when they come back. */
  code: string;
  attempts: number;
  solvedAt: string | null;
}

export interface AppState {
  version: number;
  placement: {
    session: PlacementSession | null;
    result: PlacementResult | null;
  };
  mastery: MasteryMap;
  lessonProgress: Record<string, LessonProgress>;
  /** Per-question history, used to avoid repeating recently seen questions. */
  questionLog: Record<string, QuestionLogEntry>;
  exerciseProgress: Record<string, ExerciseProgress>;
  /** Capstone id → step id → answer and done flag. */
  capstoneProgress: Record<string, CapstoneProgress>;
  /** Day-by-day activity for the streak. */
  activity: Activity;
}

export interface StorageBackend {
  read(key: string): string | null;
  write(key: string, value: string): void;
}

export const localStorageBackend: StorageBackend = {
  read: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage full or unavailable: progress stays in memory for this session.
    }
  },
};

export function emptyState(): AppState {
  return { version: STATE_VERSION, placement: { session: null, result: null }, mastery: {}, lessonProgress: {}, questionLog: {}, exerciseProgress: {}, capstoneProgress: {}, activity: emptyActivity() };
}

/** Parse saved or imported JSON. Throws with a readable message if it is not usable. */
export function parseState(json: string): AppState {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  if (typeof data !== 'object' || data === null) throw new Error('This file does not contain progress data.');
  const d = data as Partial<AppState>;
  if (d.version !== STATE_VERSION) {
    throw new Error(`Unsupported progress version (${String(d.version)}); this app reads version ${STATE_VERSION}.`);
  }
  if (typeof d.placement !== 'object' || d.placement === null || typeof d.mastery !== 'object' || d.mastery === null) {
    throw new Error('This file is missing placement or mastery data.');
  }
  return { ...emptyState(), ...d } as AppState;
}

export function loadState(backend: StorageBackend = localStorageBackend): AppState {
  const raw = backend.read(KEY);
  if (!raw) return emptyState();
  try {
    return parseState(raw);
  } catch {
    return emptyState();
  }
}

export function saveState(state: AppState, backend: StorageBackend = localStorageBackend): void {
  backend.write(KEY, JSON.stringify(state));
}

export function exportState(state: AppState): string {
  return JSON.stringify(state, null, 2);
}
