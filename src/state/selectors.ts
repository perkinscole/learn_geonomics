import { useMemo } from 'react';
import { lessons, strandIds, type Level, type StrandId } from '../content';
import { buildPath, recommendNext, researchUnlockRequirement, strandLessonsDone, type PathItem } from '../lib/path';
import { useStore } from './store';

export interface Progress {
  /** Placement levels, or novice everywhere before placement. */
  levels: Record<StrandId, Level>;
  placed: boolean;
  path: Record<StrandId, PathItem[]>;
  completed: ReadonlySet<string>;
  /** Strand lessons completed or tested out. */
  strandDone: number;
  nextLessonId: string | null;
  isResearchUnlocked: (order: number) => boolean;
}

export function useProgress(): Progress {
  const { state } = useStore();
  return useMemo(() => {
    const result = state.placement.result;
    const levels =
      result?.levels ?? (Object.fromEntries(strandIds.map((s) => [s, 'novice'])) as Record<StrandId, Level>);
    const completed = new Set(Object.keys(state.lessonProgress));
    const path = buildPath(lessons, levels, state.mastery, completed);
    const strandDone = strandLessonsDone(path);
    return {
      levels,
      placed: !!result,
      path,
      completed,
      strandDone,
      nextLessonId: recommendNext(path, strandIds),
      isResearchUnlocked: (order) => strandDone >= researchUnlockRequirement(order),
    };
  }, [state.placement.result, state.lessonProgress, state.mastery]);
}
