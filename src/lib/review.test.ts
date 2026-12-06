import { describe, expect, it } from 'vitest';
import type { Question } from '../content/types';
import { newMastery, type ConceptMastery, type MasteryMap, type ReviewState } from './mastery';
import {
  addDays,
  currentStreak,
  DAILY_CAP,
  daysBetween,
  dueConcepts,
  emptyActivity,
  enrollShaky,
  MIN_EASE,
  nextDueDate,
  pickReviewQuestion,
  recordActivity,
  scheduleReview,
  START_EASE,
  targetDifficulty,
  toDay,
  type Activity,
} from './review';

const TODAY = '2026-03-10';
const m = (over: Partial<ConceptMastery>): ConceptMastery => ({ ...newMastery(), attempts: 1, ...over });
const r = (over: Partial<ReviewState>): ReviewState => ({ intervalDays: 1, ease: START_EASE, due: TODAY, lapses: 0, ...over });

describe('dates', () => {
  it('formats local days and adds days across month and year ends', () => {
    expect(toDay(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-10', -10)).toBe('2026-02-28');
  });
  it('counts whole days between dates', () => {
    expect(daysBetween('2026-03-01', '2026-03-10')).toBe(9);
    expect(daysBetween('2026-03-10', '2026-03-01')).toBe(-9);
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2); // across a DST change in many zones
  });
});

describe('scheduleReview', () => {
  it('enters the queue on a first miss, due tomorrow', () => {
    expect(scheduleReview(null, 'wrong', TODAY)).toEqual({ intervalDays: 1, ease: START_EASE, due: '2026-03-11', lapses: 0 });
    expect(scheduleReview(null, 'idk', TODAY)?.due).toBe('2026-03-11');
  });
  it('stays out of the queue when a never-missed concept is answered correctly', () => {
    expect(scheduleReview(null, 'correct', TODAY)).toBeNull();
  });
  it('grows intervals 1 → 3 → 7 → 17 → 42 on successive correct reviews', () => {
    let review = r({});
    let day = TODAY;
    const intervals: number[] = [];
    for (let i = 0; i < 4; i++) {
      review = scheduleReview(review, 'correct', day)!;
      intervals.push(review.intervalDays);
      expect(review.due).toBe(addDays(day, review.intervalDays));
      day = review.due;
    }
    expect(intervals).toEqual([3, 7, 17, 42]);
  });
  it('raises ease slightly on success, up to a cap', () => {
    let review = r({});
    for (let i = 0; i < 30; i++) review = scheduleReview({ ...review, due: TODAY }, 'correct', TODAY)!;
    expect(review.ease).toBeLessThanOrEqual(2.8);
    expect(review.ease).toBeGreaterThan(START_EASE);
  });
  it('resets to one day, lowers ease and counts a lapse on a miss', () => {
    const next = scheduleReview(r({ intervalDays: 16, due: TODAY }), 'wrong', TODAY)!;
    expect(next.intervalDays).toBe(1);
    expect(next.due).toBe('2026-03-11');
    expect(next.ease).toBeCloseTo(START_EASE - 0.2);
    expect(next.lapses).toBe(1);
  });
  it('never lowers ease below the floor', () => {
    let review = r({});
    let day = TODAY;
    for (let i = 0; i < 20; i++) {
      review = scheduleReview(review, 'wrong', day)!;
      day = review.due;
    }
    expect(review.ease).toBeCloseTo(MIN_EASE);
    expect(review.lapses).toBe(20);
  });
  it('counts several misses on the same day once', () => {
    const first = scheduleReview(null, 'wrong', TODAY)!;
    expect(scheduleReview(first, 'idk', TODAY)).toEqual(first);
    const lapsed = scheduleReview(r({ intervalDays: 7 }), 'wrong', TODAY)!;
    expect(scheduleReview(lapsed, 'wrong', TODAY)).toEqual(lapsed);
    expect(lapsed.lapses).toBe(1);
  });
  it('does not push a review further out when answered correctly before it is due', () => {
    const scheduled = r({ intervalDays: 7, due: '2026-03-15' });
    expect(scheduleReview(scheduled, 'correct', TODAY)).toEqual(scheduled);
  });
  it('still brings a concept back tomorrow when missed before it is due', () => {
    expect(scheduleReview(r({ intervalDays: 7, due: '2026-03-15' }), 'wrong', TODAY)?.due).toBe('2026-03-11');
  });
  it('treats an overdue correct answer like a due one', () => {
    expect(scheduleReview(r({ intervalDays: 3, due: '2026-03-01' }), 'correct', TODAY)?.due).toBe(addDays(TODAY, 7));
  });
});

describe('enrollShaky', () => {
  it('enrolls answered, unscheduled concepts below the threshold', () => {
    const map: MasteryMap = { a: m({ score: 0.5 }), b: m({ score: 0.7 }), c: m({ score: 0.2, review: r({ due: '2026-04-01' }) }) };
    const out = enrollShaky(map, ['a', 'b', 'c', 'missing'], TODAY);
    expect(out.a.review?.due).toBe('2026-03-11');
    expect(out.b.review).toBeNull();
    expect(out.c.review?.due).toBe('2026-04-01');
    expect(out.missing).toBeUndefined();
  });
  it('ignores concepts that were never answered', () => {
    expect(enrollShaky({ a: newMastery() }, ['a'], TODAY).a.review).toBeNull();
  });
});

describe('dueConcepts', () => {
  const map: MasteryMap = {
    today: m({ score: 0.5, review: r({ due: TODAY }) }),
    overdue: m({ score: 0.9, review: r({ due: '2026-03-05' }) }),
    weakToday: m({ score: 0.2, review: r({ due: TODAY }) }),
    future: m({ review: r({ due: '2026-03-11' }) }),
    none: m({}),
  };
  it('returns only concepts due today or earlier, most overdue first, then weakest', () => {
    expect(dueConcepts(map, TODAY)).toEqual([
      { conceptId: 'overdue', overdueDays: 5 },
      { conceptId: 'weakToday', overdueDays: 0 },
      { conceptId: 'today', overdueDays: 0 },
    ]);
  });
  it('caps the daily queue', () => {
    const many: MasteryMap = Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`c${i}`, m({ review: r({}) })]));
    expect(dueConcepts(many, TODAY)).toHaveLength(DAILY_CAP);
    expect(dueConcepts(many, TODAY, 5)).toHaveLength(5);
  });
  it('reports the next future due date', () => {
    expect(nextDueDate(map, TODAY)).toBe('2026-03-11');
    expect(nextDueDate({ none: m({}) }, TODAY)).toBeNull();
  });
});

describe('pickReviewQuestion', () => {
  const q = (id: string, difficulty: 1 | 2 | 3, conceptId = 'a'): Question => ({
    id, conceptId, difficulty, strand: 'cell', pool: 'check', prompt: '', choices: [], answer: 0,
  });
  const pool = [q('e', 1), q('m', 2), q('h', 3), q('m2', 2), q('other', 2, 'b')];

  it('matches difficulty to mastery', () => {
    expect([0.1, 0.5, 0.9].map(targetDifficulty)).toEqual([1, 2, 3]);
  });
  it('only uses questions for the concept', () => {
    for (let i = 0; i < 20; i++) expect(pickReviewQuestion('a', pool, {}, 0.5)?.conceptId).toBe('a');
    expect(pickReviewQuestion('zzz', pool, {}, 0.5)).toBeNull();
  });
  it('prefers questions not seen recently', () => {
    const log = { e: { lastSeen: '2026-03-09' }, m: { lastSeen: '2026-03-08' }, h: { lastSeen: '2026-01-01' } };
    // Oldest half: m2 (never seen) and h. Target difficulty 2 → m2.
    expect(pickReviewQuestion('a', pool, log, 0.5)?.id).toBe('m2');
    // With high mastery the hard, long-unseen question wins.
    expect(pickReviewQuestion('a', pool, log, 0.9)?.id).toBe('h');
  });
  it('still returns a question when there is only one', () => {
    expect(pickReviewQuestion('b', pool, { other: { lastSeen: '2026-03-10' } }, 0.1)?.id).toBe('other');
  });
});

describe('streak', () => {
  it('starts at 1, extends on consecutive days and ignores repeat activity in a day', () => {
    let a = recordActivity(emptyActivity(), '2026-03-10');
    expect(a.streak).toBe(1);
    expect(recordActivity(a, '2026-03-10')).toBe(a);
    a = recordActivity(a, '2026-03-11');
    a = recordActivity(a, '2026-03-12');
    expect(a).toEqual({ lastActiveDay: '2026-03-12', streak: 3, longest: 3 });
  });
  it('restarts after a missed day but keeps the longest streak', () => {
    let a: Activity = { lastActiveDay: '2026-03-12', streak: 3, longest: 3 };
    a = recordActivity(a, '2026-03-14');
    expect(a).toEqual({ lastActiveDay: '2026-03-14', streak: 1, longest: 3 });
  });
  it('shows the streak through the following day, then zero', () => {
    const a = { lastActiveDay: '2026-03-12', streak: 3, longest: 3 };
    expect(currentStreak(a, '2026-03-12')).toBe(3);
    expect(currentStreak(a, '2026-03-13')).toBe(3);
    expect(currentStreak(a, '2026-03-14')).toBe(0);
    expect(currentStreak(emptyActivity(), '2026-03-14')).toBe(0);
  });
});
