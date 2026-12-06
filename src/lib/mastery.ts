import type { Difficulty } from '../content/types';

export type Outcome = 'correct' | 'wrong' | 'idk';

export interface ReviewState {
  intervalDays: number;
  ease: number;
  /** ISO date (YYYY-MM-DD) the concept is next due. */
  due: string;
  lapses: number;
}

export interface ConceptMastery {
  /** 0..1 estimate of how well the concept is known. */
  score: number;
  attempts: number;
  correct: number;
  /** Consecutive non-correct answers. Two triggers a prerequisite offer. */
  missStreak: number;
  lastAnswered: string | null;
  review: ReviewState | null;
}

export type MasteryMap = Record<string, ConceptMastery>;

/** Score assumed for a concept before any evidence. */
export const PRIOR_SCORE = 0.3;
export const MASTERED = 0.8;
export const SHAKY = 0.4;

// How far one answer moves the score toward 1 (correct) or 0 (not correct).
// A hard question answered correctly is strong evidence of knowing; an easy
// question missed is strong evidence of not knowing.
const RATE_CORRECT: Record<Difficulty, number> = { 1: 0.25, 2: 0.35, 3: 0.45 };
const RATE_MISS: Record<Difficulty, number> = { 1: 0.45, 2: 0.35, 3: 0.25 };

export function newMastery(): ConceptMastery {
  return { score: PRIOR_SCORE, attempts: 0, correct: 0, missStreak: 0, lastAnswered: null, review: null };
}

/** Pure update of one concept's mastery after one answer. */
export function updateMastery(
  prev: ConceptMastery | undefined,
  difficulty: Difficulty,
  outcome: Outcome,
  now: string,
): ConceptMastery {
  const m = prev ?? newMastery();
  const isCorrect = outcome === 'correct';
  const target = isCorrect ? 1 : 0;
  const rate = isCorrect ? RATE_CORRECT[difficulty] : RATE_MISS[difficulty];
  return {
    ...m,
    score: m.score + rate * (target - m.score),
    attempts: m.attempts + 1,
    correct: m.correct + (isCorrect ? 1 : 0),
    missStreak: isCorrect ? 0 : m.missStreak + 1,
    lastAnswered: now,
  };
}

export function recordAnswer(
  map: MasteryMap,
  conceptId: string,
  difficulty: Difficulty,
  outcome: Outcome,
  now: string,
): MasteryMap {
  return { ...map, [conceptId]: updateMastery(map[conceptId], difficulty, outcome, now) };
}

export type Band = 'unseen' | 'shaky' | 'learning' | 'mastered';

export function band(m: ConceptMastery | undefined): Band {
  if (!m || m.attempts === 0) return 'unseen';
  if (m.score >= MASTERED) return 'mastered';
  if (m.score < SHAKY) return 'shaky';
  return 'learning';
}

/** Mean score over a set of concepts, for display; concepts never answered count as 0. */
export function meanScore(map: MasteryMap, conceptIds: string[]): number {
  if (conceptIds.length === 0) return 0;
  return conceptIds.reduce((sum, id) => sum + (map[id] && map[id].attempts > 0 ? map[id].score : 0), 0) / conceptIds.length;
}
