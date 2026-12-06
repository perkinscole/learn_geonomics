import type { Difficulty, Question } from '../content/types';
import type { ConceptMastery, MasteryMap, Outcome, ReviewState } from './mastery';

// Spaced repetition per concept, in the style of SM-2.
// A concept enters the queue the first time it is missed after being taught,
// or when a lesson ends with it still shaky. Each successful review pushes the
// next one further out (1 → 3 → 7 → 17 → 42 days, since ease rises a little each time); a miss
// brings it back tomorrow and makes later intervals grow more slowly.

export const START_EASE = 2.3;
export const MIN_EASE = 1.3;
export const MAX_EASE = 2.8;
export const EASE_STEP_UP = 0.05;
export const EASE_STEP_DOWN = 0.2;
/** Concepts below this score at the end of a lesson are enrolled for review. */
export const ENROLL_BELOW = 0.6;
export const DAILY_CAP = 20;

/** Local calendar date as YYYY-MM-DD. */
export function toDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  // Noon avoids daylight-saving edges.
  return toDay(new Date(y, m - 1, d + n, 12));
}

/** Whole days from `from` to `to` (negative if `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  const parse = (s: string) => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((parse(to) - parse(from)) / 86_400_000);
}

function firstSchedule(today: string): ReviewState {
  return { intervalDays: 1, ease: START_EASE, due: addDays(today, 1), lapses: 0 };
}

function nextInterval(r: ReviewState): number {
  return r.intervalDays <= 1 ? 3 : Math.round(r.intervalDays * r.ease);
}

/**
 * New review schedule for a concept after one answer.
 * - Miss: (re)enters the queue, due tomorrow; ease drops if it was already scheduled.
 *   Several misses on the same day count once.
 * - Correct while due: interval grows and ease rises slightly.
 * - Correct before it is due (for example inside a lesson): schedule unchanged,
 *   so answering early cannot push a review further away.
 * - Correct and never scheduled: stays out of the queue.
 */
export function scheduleReview(review: ReviewState | null, outcome: Outcome, today: string): ReviewState | null {
  if (outcome !== 'correct') {
    if (!review) return firstSchedule(today);
    // Already reset today: further misses the same day do not pile on more penalty.
    if (review.intervalDays === 1 && review.due === addDays(today, 1)) return review;
    return {
      intervalDays: 1,
      ease: Math.max(MIN_EASE, review.ease - EASE_STEP_DOWN),
      due: addDays(today, 1),
      lapses: review.lapses + 1,
    };
  }
  if (!review) return null;
  if (review.due > today) return review;
  const intervalDays = nextInterval(review);
  return {
    intervalDays,
    ease: Math.min(MAX_EASE, review.ease + EASE_STEP_UP),
    due: addDays(today, intervalDays),
    lapses: review.lapses,
  };
}

/** Enroll concepts that are still shaky when a lesson ends and are not yet scheduled. */
export function enrollShaky(map: MasteryMap, conceptIds: string[], today: string): MasteryMap {
  let out = map;
  for (const id of conceptIds) {
    const m = out[id];
    if (m && m.attempts > 0 && !m.review && m.score < ENROLL_BELOW) {
      out = { ...out, [id]: { ...m, review: firstSchedule(today) } };
    }
  }
  return out;
}

export interface DueItem {
  conceptId: string;
  overdueDays: number;
}

/** Concepts due today or earlier: most overdue first, then weakest first. */
export function dueConcepts(map: MasteryMap, today: string, cap: number = DAILY_CAP): DueItem[] {
  return Object.entries(map)
    .filter((e): e is [string, ConceptMastery & { review: ReviewState }] => !!e[1].review && e[1].review.due <= today)
    .map(([conceptId, m]) => ({ conceptId, overdueDays: daysBetween(m.review.due, today), score: m.score }))
    .sort((a, b) => b.overdueDays - a.overdueDays || a.score - b.score || a.conceptId.localeCompare(b.conceptId))
    .slice(0, cap)
    .map(({ conceptId, overdueDays }) => ({ conceptId, overdueDays }));
}

/** Earliest future due date, or null if nothing is scheduled after today. */
export function nextDueDate(map: MasteryMap, today: string): string | null {
  const future = Object.values(map)
    .map((m) => m.review?.due)
    .filter((d): d is string => !!d && d > today)
    .sort();
  return future[0] ?? null;
}

export function targetDifficulty(score: number): Difficulty {
  if (score < 0.4) return 1;
  if (score < 0.7) return 2;
  return 3;
}

/**
 * Choose the question to ask for a concept: from the half of its questions
 * seen longest ago (never-seen first), the one closest to the difficulty that
 * suits the current mastery score.
 */
export function pickReviewQuestion(
  conceptId: string,
  questions: Question[],
  log: Record<string, { lastSeen: string }>,
  score: number,
  rng: () => number = Math.random,
): Question | null {
  const candidates = questions.filter((q) => q.conceptId === conceptId);
  if (candidates.length === 0) return null;
  const byAge = [...candidates].sort((a, b) => (log[a.id]?.lastSeen ?? '').localeCompare(log[b.id]?.lastSeen ?? ''));
  const oldest = byAge.slice(0, Math.ceil(byAge.length / 2));
  const target = targetDifficulty(score);
  const best = Math.min(...oldest.map((q) => Math.abs(q.difficulty - target)));
  const pool = oldest.filter((q) => Math.abs(q.difficulty - target) === best);
  return pool[Math.floor(rng() * pool.length)];
}

// ---------- Streak ----------

export interface Activity {
  /** Last local day on which a question was answered. */
  lastActiveDay: string | null;
  streak: number;
  longest: number;
}

export function emptyActivity(): Activity {
  return { lastActiveDay: null, streak: 0, longest: 0 };
}

/** Record activity on `today`: consecutive days extend the streak, a gap restarts it at 1. */
export function recordActivity(a: Activity, today: string): Activity {
  if (a.lastActiveDay === today) return a;
  const streak = a.lastActiveDay && daysBetween(a.lastActiveDay, today) === 1 ? a.streak + 1 : 1;
  return { lastActiveDay: today, streak, longest: Math.max(a.longest, streak) };
}

/** The streak to display: it survives until the end of the day after the last active day. */
export function currentStreak(a: Activity, today: string): number {
  if (!a.lastActiveDay) return 0;
  return daysBetween(a.lastActiveDay, today) <= 1 ? a.streak : 0;
}
