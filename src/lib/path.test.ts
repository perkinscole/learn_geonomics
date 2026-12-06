import { describe, expect, it } from 'vitest';
import { lessons, strandIds } from '../content';
import type { LessonMeta, Level, StrandId } from '../content/types';
import { newMastery } from './mastery';
import { buildPath, buildStrandPath } from './path';

const mk = (order: number, tier: Level, conceptIds: string[]): LessonMeta => ({
  id: `l${order}`, strand: 'cell', order, tier, title: `L${order}`, minutes: 5, conceptIds,
});
const strand = [mk(1, 'novice', ['a']), mk(2, 'novice', ['b']), mk(3, 'developing', ['c']), mk(4, 'proficient', ['d'])];
const known = (score: number) => ({ ...newMastery(), attempts: 2, score });

describe('buildStrandPath', () => {
  it('starts a novice at the first lesson', () => {
    expect(buildStrandPath(strand, 'novice', {}).map((p) => p.status)).toEqual(['start', 'upcoming', 'upcoming', 'upcoming']);
  });
  it('skips lower tiers for a developing learner', () => {
    expect(buildStrandPath(strand, 'developing', {}).map((p) => p.status)).toEqual(['tested-out', 'tested-out', 'start', 'upcoming']);
  });
  it('starts a proficient learner at the advanced lessons', () => {
    expect(buildStrandPath(strand, 'proficient', {}).map((p) => p.status)).toEqual(['tested-out', 'tested-out', 'tested-out', 'start']);
  });
  it('skips a lesson whose concepts are all mastered', () => {
    expect(buildStrandPath(strand, 'novice', { a: known(0.9) }).map((p) => p.status)).toEqual(['tested-out', 'start', 'upcoming', 'upcoming']);
  });
  it('does not skip a lesson that is only partly mastered', () => {
    const two = [mk(1, 'novice', ['a', 'b'])];
    expect(buildStrandPath(two, 'novice', { a: known(0.9) })[0].status).toBe('start');
  });
  it('orders by lesson order regardless of input order', () => {
    expect(buildStrandPath([...strand].reverse(), 'novice', {}).map((p) => p.lessonId)).toEqual(['l1', 'l2', 'l3', 'l4']);
  });
});

describe('buildPath on the real outline', () => {
  it('gives every strand exactly one starting lesson at each level', () => {
    for (const level of ['novice', 'developing', 'proficient'] as Level[]) {
      const levels = Object.fromEntries(strandIds.map((s) => [s, level])) as Record<StrandId, Level>;
      const path = buildPath(lessons, levels, {});
      for (const s of strandIds) {
        expect(path[s]).toHaveLength(6);
        expect(path[s].filter((p) => p.status === 'start')).toHaveLength(1);
      }
    }
  });
});

import { recommendNext, researchUnlockRequirement, strandLessonsDone } from './path';

describe('completed lessons, recommendation and research unlocks', () => {
  it('marks completed lessons and resumes at the next one', () => {
    const p = buildStrandPath(strand, 'novice', {}, new Set(['l1']));
    expect(p.map((i) => i.status)).toEqual(['completed', 'start', 'upcoming', 'upcoming']);
  });
  it('keeps a lesson completed even if it would also be tested out', () => {
    expect(buildStrandPath(strand, 'proficient', {}, new Set(['l1']))[0].status).toBe('completed');
  });
  it('recommends the strand with the least done, ties to the earlier strand', () => {
    const levels = Object.fromEntries(strandIds.map((s) => [s, 'novice'])) as Record<StrandId, Level>;
    expect(recommendNext(buildPath(lessons, levels, {}), strandIds)).toBe('cell-1');
    const afterOne = buildPath(lessons, levels, {}, new Set(['cell-1']));
    expect(recommendNext(afterOne, strandIds)).toBe('genetics-1');
    expect(strandLessonsDone(afterOne)).toBe(1);
  });
  it('returns null when every strand is finished', () => {
    const levels = Object.fromEntries(strandIds.map((s) => [s, 'novice'])) as Record<StrandId, Level>;
    const all = new Set(lessons.map((l) => l.id));
    expect(recommendNext(buildPath(lessons, levels, {}, all), strandIds)).toBeNull();
  });
  it('opens research lessons two strand lessons apart', () => {
    expect([1, 2, 3, 4, 5].map(researchUnlockRequirement)).toEqual([0, 2, 4, 6, 8]);
  });
});
