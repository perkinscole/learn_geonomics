import type { LessonMeta, Level, StrandId } from '../content/types';
import { MASTERED, type MasteryMap } from './mastery';

export type PathStatus = 'tested-out' | 'start' | 'upcoming';

export interface PathItem {
  lessonId: string;
  status: PathStatus;
}

const RANK: Record<Level, number> = { novice: 0, developing: 1, proficient: 2 };

/**
 * A lesson is skipped when its tier is below the learner's placement level,
 * or when every concept it teaches is already mastered. The first lesson that
 * is not skipped is where the strand starts.
 */
export function buildStrandPath(lessons: LessonMeta[], level: Level, mastery: MasteryMap): PathItem[] {
  const ordered = [...lessons].sort((a, b) => a.order - b.order);
  let started = false;
  return ordered.map((lesson) => {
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
): Record<StrandId, PathItem[]> {
  const out = {} as Record<StrandId, PathItem[]>;
  for (const strand of Object.keys(levels) as StrandId[]) {
    out[strand] = buildStrandPath(lessons.filter((l) => l.strand === strand), levels[strand], mastery);
  }
  return out;
}
