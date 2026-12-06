import type { LessonMeta, Level, StrandId } from '../content/types';
import { MASTERED, type MasteryMap } from './mastery';

export type PathStatus = 'completed' | 'tested-out' | 'start' | 'upcoming';

export interface PathItem {
  lessonId: string;
  status: PathStatus;
}

const RANK: Record<Level, number> = { novice: 0, developing: 1, proficient: 2 };

/**
 * A lesson is skipped when its tier is below the learner's placement level,
 * or when every concept it teaches is already mastered. The first lesson that
 * is neither completed nor skipped is where the strand starts (or resumes).
 */
export function buildStrandPath(
  lessons: LessonMeta[],
  level: Level,
  mastery: MasteryMap,
  completed: ReadonlySet<string> = new Set(),
): PathItem[] {
  const ordered = [...lessons].sort((a, b) => a.order - b.order);
  let started = false;
  return ordered.map((lesson) => {
    if (completed.has(lesson.id)) return { lessonId: lesson.id, status: 'completed' };
    const belowLevel = RANK[lesson.tier] < RANK[level];
    const allMastered =
      lesson.conceptIds.length > 0 && lesson.conceptIds.every((id) => (mastery[id]?.score ?? 0) >= MASTERED);
    if (belowLevel || allMastered) return { lessonId: lesson.id, status: 'tested-out' };
    if (!started) {
      started = true;
      return { lessonId: lesson.id, status: 'start' };
    }
    return { lessonId: lesson.id, status: 'upcoming' };
  });
}

export function buildPath(
  lessons: LessonMeta[],
  levels: Record<StrandId, Level>,
  mastery: MasteryMap,
  completed: ReadonlySet<string> = new Set(),
): Record<StrandId, PathItem[]> {
  const out = {} as Record<StrandId, PathItem[]>;
  for (const strand of Object.keys(levels) as StrandId[]) {
    out[strand] = buildStrandPath(lessons.filter((l) => l.strand === strand), levels[strand], mastery, completed);
  }
  return out;
}

/**
 * The next lesson to suggest: the resume point of the strand where the learner
 * has done the least so far, so progress stays balanced across strands. Ties
 * go to the earlier strand in `strandOrder`.
 */
export function recommendNext(path: Record<StrandId, PathItem[]>, strandOrder: StrandId[]): string | null {
  let best: { lessonId: string; done: number } | null = null;
  for (const strand of strandOrder) {
    const items = path[strand] ?? [];
    const next = items.find((i) => i.status === 'start');
    if (!next) continue;
    const done = items.filter((i) => i.status === 'completed' || i.status === 'tested-out').length;
    if (!best || done < best.done) best = { lessonId: next.lessonId, done };
  }
  return best ? best.lessonId : null;
}

/** Strand lessons that must be completed or tested out before each research-skills lesson opens. */
export const RESEARCH_UNLOCK_STEP = 2;

/** The first research lesson is always open; lesson n needs 2 × (n − 1) strand lessons behind you. */
export function researchUnlockRequirement(order: number): number {
  return Math.max(0, (order - 1) * RESEARCH_UNLOCK_STEP);
}

export function strandLessonsDone(path: Record<StrandId, PathItem[]>): number {
  return Object.values(path)
    .flat()
    .filter((i) => i.status === 'completed' || i.status === 'tested-out').length;
}
