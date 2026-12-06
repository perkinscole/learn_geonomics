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
