import { describe, expect, it } from 'vitest';
import { band, MASTERED, meanScore, newMastery, PRIOR_SCORE, recordAnswer, updateMastery } from './mastery';

const NOW = '2026-01-01T00:00:00.000Z';

describe('updateMastery', () => {
  it('starts from the prior and counts attempts', () => {
    const m = updateMastery(undefined, 2, 'correct', NOW);
    expect(m.attempts).toBe(1);
    expect(m.correct).toBe(1);
    expect(m.score).toBeGreaterThan(PRIOR_SCORE);
    expect(m.lastAnswered).toBe(NOW);
  });

  it('raises the score on correct and lowers it on wrong', () => {
    const base = { ...newMastery(), score: 0.5 };
    expect(updateMastery(base, 2, 'correct', NOW).score).toBeGreaterThan(0.5);
    expect(updateMastery(base, 2, 'wrong', NOW).score).toBeLessThan(0.5);
  });

  it('rewards a hard correct answer more than an easy one', () => {
    const base = { ...newMastery(), score: 0.5 };
    expect(updateMastery(base, 3, 'correct', NOW).score).toBeGreaterThan(updateMastery(base, 1, 'correct', NOW).score);
  });

  it('penalizes an easy miss more than a hard one', () => {
    const base = { ...newMastery(), score: 0.5 };
    expect(updateMastery(base, 1, 'wrong', NOW).score).toBeLessThan(updateMastery(base, 3, 'wrong', NOW).score);
  });

  it('treats "I don\'t know" like a miss', () => {
    const base = { ...newMastery(), score: 0.5 };
    expect(updateMastery(base, 2, 'idk', NOW).score).toBe(updateMastery(base, 2, 'wrong', NOW).score);
  });

  it('keeps the score within 0..1 under long runs', () => {
    let up = newMastery();
    let down = newMastery();
    for (let i = 0; i < 50; i++) {
      up = updateMastery(up, 3, 'correct', NOW);
      down = updateMastery(down, 1, 'wrong', NOW);
    }
    expect(up.score).toBeLessThanOrEqual(1);
    expect(up.score).toBeGreaterThan(MASTERED);
    expect(down.score).toBeGreaterThanOrEqual(0);
    expect(down.score).toBeLessThan(0.01);
  });

  it('tracks consecutive misses and resets on a correct answer', () => {
    let m = updateMastery(undefined, 2, 'wrong', NOW);
    m = updateMastery(m, 2, 'idk', NOW);
    expect(m.missStreak).toBe(2);
    m = updateMastery(m, 2, 'correct', NOW);
    expect(m.missStreak).toBe(0);
  });

  it('does not mutate its input', () => {
    const base = newMastery();
    updateMastery(base, 2, 'correct', NOW);
    expect(base).toEqual(newMastery());
  });
});

describe('recordAnswer, band and meanScore', () => {
  it('updates only the answered concept', () => {
    const map = recordAnswer({}, 'a', 2, 'correct', NOW);
    expect(Object.keys(map)).toEqual(['a']);
  });

  it('classifies bands', () => {
    expect(band(undefined)).toBe('unseen');
    expect(band({ ...newMastery(), attempts: 1, score: 0.2 })).toBe('shaky');
    expect(band({ ...newMastery(), attempts: 1, score: 0.6 })).toBe('learning');
    expect(band({ ...newMastery(), attempts: 1, score: 0.85 })).toBe('mastered');
  });

  it('averages scores, counting unanswered concepts as zero', () => {
    const map = { a: { ...newMastery(), attempts: 1, score: 0.9 }, c: newMastery() };
    expect(meanScore(map, ['a', 'b', 'c'])).toBeCloseTo(0.3);
    expect(meanScore(map, [])).toBe(0);
  });
});
