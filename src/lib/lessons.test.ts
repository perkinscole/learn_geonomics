import { describe, expect, it } from 'vitest';
import type { Concept, LessonMeta } from '../content/types';
import { needsRemediation, nextLessonInStrand, prerequisiteLessonFor, summarizeChecks } from './lessons';
import { newMastery, updateMastery } from './mastery';

const concept = (id: string, prerequisites: string[] = []): Concept => ({ id, strand: 'cell', name: id, summary: '', prerequisites });
const lesson = (order: number, conceptIds: string[]): LessonMeta => ({
  id: `cell-${order}`, strand: 'cell', order, tier: 'novice', title: '', minutes: 5, conceptIds,
});
const concepts = Object.fromEntries(
  [concept('a'), concept('b', ['a']), concept('c', ['b']), concept('d'), concept('e', ['d'])].map((c) => [c.id, c]),
);
const lessons = [lesson(1, ['a']), lesson(2, ['b', 'd']), lesson(3, ['c', 'e'])];

describe('needsRemediation', () => {
  it('triggers after two consecutive misses and clears after a correct answer', () => {
    let m = updateMastery(newMastery(), 2, 'wrong', 't');
    expect(needsRemediation(m)).toBe(false);
    m = updateMastery(m, 2, 'idk', 't');
    expect(needsRemediation(m)).toBe(true);
    m = updateMastery(m, 2, 'correct', 't');
    expect(needsRemediation(m)).toBe(false);
    expect(needsRemediation(undefined)).toBe(false);
  });
});

describe('prerequisiteLessonFor', () => {
  it('offers the lesson that teaches the prerequisite concept', () => {
    expect(prerequisiteLessonFor('c', concepts, lessons, 'cell-3')?.id).toBe('cell-2');
    expect(prerequisiteLessonFor('b', concepts, lessons, 'cell-2')?.id).toBe('cell-1');
  });
  it('falls back to the previous lesson when the prerequisite is taught in the current lesson', () => {
    // e's prerequisite d is taught in cell-2; asked from inside cell-2 it falls back to cell-3's predecessor.
    expect(prerequisiteLessonFor('e', concepts, lessons, 'cell-2')).toBeNull();
    // d has no prerequisites: fall back to the lesson before the one that teaches d.
    expect(prerequisiteLessonFor('d', concepts, lessons, 'cell-2')?.id).toBe('cell-1');
  });
  it('returns null at the very start of a strand or for unknown concepts', () => {
    expect(prerequisiteLessonFor('a', concepts, lessons, 'cell-1')).toBeNull();
    expect(prerequisiteLessonFor('zzz', concepts, lessons)).toBeNull();
  });
});

describe('nextLessonInStrand and summarizeChecks', () => {
  it('finds the following lesson or null at the end', () => {
    expect(nextLessonInStrand(lessons, 'cell-1')?.id).toBe('cell-2');
    expect(nextLessonInStrand(lessons, 'cell-3')).toBeNull();
  });
  it('marks a run as aced only when everything is correct', () => {
    expect(summarizeChecks(['correct', 'correct'])).toEqual({ correct: 2, total: 2, aced: true, passed: true });
    expect(summarizeChecks(['correct', 'idk']).aced).toBe(false);
    expect(summarizeChecks([]).aced).toBe(false);
  });
  it('passes a run with at least half correct', () => {
    expect(summarizeChecks(['correct', 'correct', 'wrong', 'idk']).passed).toBe(true);
    expect(summarizeChecks(['correct', 'wrong', 'wrong', 'idk']).passed).toBe(false);
    expect(summarizeChecks([]).passed).toBe(false);
  });
});
