import type { Concept, LessonMeta } from '../content/types';
import type { ConceptMastery, Outcome } from './mastery';

/** Consecutive misses on a concept that trigger a prerequisite offer. */
export const REMEDIATION_STREAK = 2;

export function needsRemediation(m: ConceptMastery | undefined): boolean {
  return !!m && m.missStreak >= REMEDIATION_STREAK;
}

/**
 * The simpler lesson to offer when a concept keeps being missed: the lesson
 * teaching one of its prerequisite concepts, else the previous lesson in the
 * same strand. Never the lesson the learner is already in.
 */
export function prerequisiteLessonFor(
  conceptId: string,
  concepts: Record<string, Concept>,
  lessons: LessonMeta[],
  currentLessonId?: string,
): LessonMeta | null {
  const concept = concepts[conceptId];
  if (!concept) return null;
  for (const pre of concept.prerequisites) {
    const lesson = lessons.find((l) => l.conceptIds.includes(pre));
    if (lesson && lesson.id !== currentLessonId) return lesson;
  }
  const home = lessons.find((l) => l.conceptIds.includes(conceptId));
  if (!home) return null;
  const previous = lessons.find((l) => l.strand === home.strand && l.order === home.order - 1);
  return previous && previous.id !== currentLessonId ? previous : null;
}

export function nextLessonInStrand(lessons: LessonMeta[], lessonId: string): LessonMeta | null {
  const current = lessons.find((l) => l.id === lessonId);
  if (!current) return null;
  return lessons.find((l) => l.strand === current.strand && l.order === current.order + 1) ?? null;
}

export interface CheckSummary {
  correct: number;
  total: number;
  /** All answered correctly: unlocks the challenge and skip-ahead offers. */
  aced: boolean;
  /** At least half correct: the lesson counts as completed. */
  passed: boolean;
}

export function summarizeChecks(outcomes: Outcome[]): CheckSummary {
  const correct = outcomes.filter((o) => o === 'correct').length;
  const total = outcomes.length;
  return { correct, total, aced: total > 0 && correct === total, passed: total > 0 && correct * 2 >= total };
}
