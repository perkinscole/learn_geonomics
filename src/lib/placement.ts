import type { Difficulty, Level, Question, StrandId } from '../content/types';
import type { Outcome } from './mastery';

export const QUESTIONS_PER_STRAND = 4;
export const START_DIFFICULTY: Difficulty = 2;

export interface PlacementAnswer {
  questionId: string;
  strand: StrandId;
  conceptId: string;
  difficulty: Difficulty;
  outcome: Outcome;
  /** Index of the chosen choice, or null for "I don't know". Kept for the answer review. */
  selected?: number | null;
  /** True when the learner flagged the answer as a guess. A correct guess is scored as "idk". */
  guessed?: boolean;
}

/**
 * Outcome used for scoring. A correct answer the learner says was a guess does
 * not count as knowing it, so it is scored like "I don't know".
 */
export function placementOutcome(choice: number | null, answer: number, guessed: boolean): Outcome {
  if (choice === null) return 'idk';
  if (choice !== answer) return 'wrong';
  return guessed ? 'idk' : 'correct';
}

export interface PlacementSession {
  /** Strands in the order they are cycled through. */
  strandOrder: StrandId[];
  answers: PlacementAnswer[];
  /** Difficulty the next question in each strand will be asked at. */
  nextDifficulty: Record<StrandId, Difficulty>;
  /** Id of the question currently shown, or null when finished. */
  currentQuestionId: string | null;
}

export type Rng = () => number;

/** Staircase rule: up one step after a correct answer, down one otherwise. */
export function stepDifficulty(current: Difficulty, outcome: Outcome): Difficulty {
  const next = outcome === 'correct' ? current + 1 : current - 1;
  return Math.min(3, Math.max(1, next)) as Difficulty;
}

/**
 * Level from one strand's answers. Two correct answers are required at a
 * level so that a single lucky guess cannot promote the learner.
 */
export function levelFromAnswers(answers: PlacementAnswer[]): Level {
  const correctAt = (min: Difficulty) =>
    answers.filter((a) => a.outcome === 'correct' && a.difficulty >= min).length;
  if (correctAt(3) >= 2) return 'proficient';
  if (correctAt(2) >= 2) return 'developing';
  return 'novice';
}

export function levelsByStrand(strandIds: StrandId[], answers: PlacementAnswer[]): Record<StrandId, Level> {
  return Object.fromEntries(
    strandIds.map((s) => [s, levelFromAnswers(answers.filter((a) => a.strand === s))]),
  ) as Record<StrandId, Level>;
}

/**
 * Pick an unasked question for the strand, at the wanted difficulty if one is
 * left, otherwise at the nearest difficulty that has one.
 */
export function pickQuestion(
  pool: Question[],
  strand: StrandId,
  difficulty: Difficulty,
  askedIds: Set<string>,
  rng: Rng = Math.random,
): Question | null {
  const available = pool.filter((q) => q.strand === strand && !askedIds.has(q.id));
  if (available.length === 0) return null;
  const distance = Math.min(...available.map((q) => Math.abs(q.difficulty - difficulty)));
  const candidates = available.filter((q) => Math.abs(q.difficulty - difficulty) === distance);
  return candidates[Math.floor(rng() * candidates.length)];
}

export function totalQuestions(session: PlacementSession): number {
  return session.strandOrder.length * QUESTIONS_PER_STRAND;
}

export function isComplete(session: PlacementSession): boolean {
  return session.answers.length >= totalQuestions(session);
}

function strandForTurn(session: PlacementSession, turn: number): StrandId {
  return session.strandOrder[turn % session.strandOrder.length];
}

function withNextQuestion(session: PlacementSession, pool: Question[], rng: Rng): PlacementSession {
  if (isComplete(session)) return { ...session, currentQuestionId: null };
  const strand = strandForTurn(session, session.answers.length);
  const asked = new Set(session.answers.map((a) => a.questionId));
  const q = pickQuestion(pool, strand, session.nextDifficulty[strand], asked, rng);
  return { ...session, currentQuestionId: q ? q.id : null };
}

export function startPlacement(strandIds: StrandId[], pool: Question[], rng: Rng = Math.random): PlacementSession {
  const session: PlacementSession = {
    strandOrder: strandIds,
    answers: [],
    nextDifficulty: Object.fromEntries(strandIds.map((s) => [s, START_DIFFICULTY])) as Record<StrandId, Difficulty>,
    currentQuestionId: null,
  };
  return withNextQuestion(session, pool, rng);
}

/** Record the answer to the current question and move to the next one. */
export function answerPlacement(
  session: PlacementSession,
  pool: Question[],
  outcome: Outcome,
  rng: Rng = Math.random,
  selected: number | null = null,
  guessed = false,
): PlacementSession {
  const q = pool.find((p) => p.id === session.currentQuestionId);
  if (!q) return session;
  const strand = q.strand as StrandId;
  const answer: PlacementAnswer = {
    questionId: q.id,
    strand,
    conceptId: q.conceptId,
    difficulty: q.difficulty,
    outcome,
    selected,
    ...(guessed ? { guessed: true } : {}),
  };
  return withNextQuestion(
    {
      ...session,
      answers: [...session.answers, answer],
      nextDifficulty: { ...session.nextDifficulty, [strand]: stepDifficulty(q.difficulty, outcome) },
    },
    pool,
    rng,
  );
}
