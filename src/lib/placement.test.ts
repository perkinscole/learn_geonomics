import { describe, expect, it } from 'vitest';
import { placementQuestions, strandIds } from '../content';
import type { Difficulty, StrandId } from '../content/types';
import type { Outcome } from './mastery';
import {
  answerPlacement,
  isComplete,
  levelFromAnswers,
  levelsByStrand,
  pickQuestion,
  placementOutcome,
  QUESTIONS_PER_STRAND,
  startPlacement,
  stepDifficulty,
  type PlacementAnswer,
} from './placement';

const ans = (difficulty: Difficulty, outcome: Outcome, strand: StrandId = 'cell'): PlacementAnswer => ({
  questionId: `q-${Math.random()}`,
  strand,
  conceptId: 'c',
  difficulty,
  outcome,
});

const byId = Object.fromEntries(placementQuestions.map((q) => [q.id, q]));

/** Run a whole placement with a fixed policy for answering. */
function run(policy: (strand: StrandId, difficulty: Difficulty) => Outcome) {
  let s = startPlacement(strandIds, placementQuestions, () => 0);
  while (!isComplete(s)) {
    const q = byId[s.currentQuestionId!];
    s = answerPlacement(s, placementQuestions, policy(q.strand as StrandId, q.difficulty), () => 0);
  }
  return s;
}

describe('stepDifficulty', () => {
  it('steps up on a correct answer and down otherwise', () => {
    expect(stepDifficulty(2, 'correct')).toBe(3);
    expect(stepDifficulty(2, 'wrong')).toBe(1);
    expect(stepDifficulty(2, 'idk')).toBe(1);
  });
  it('clamps to the 1..3 range', () => {
    expect(stepDifficulty(3, 'correct')).toBe(3);
    expect(stepDifficulty(1, 'wrong')).toBe(1);
  });
});

describe('levelFromAnswers', () => {
  it('is proficient with two hard questions correct', () => {
    expect(levelFromAnswers([ans(2, 'correct'), ans(3, 'correct'), ans(3, 'correct'), ans(3, 'wrong')])).toBe('proficient');
  });
  it('does not promote to proficient on a single hard answer', () => {
    expect(levelFromAnswers([ans(2, 'correct'), ans(3, 'correct'), ans(3, 'wrong'), ans(2, 'correct')])).toBe('developing');
  });
  it('is developing with two medium-or-harder correct', () => {
    expect(levelFromAnswers([ans(2, 'correct'), ans(3, 'wrong'), ans(2, 'correct'), ans(3, 'wrong')])).toBe('developing');
  });
  it('is novice when only easy questions are answered correctly', () => {
    expect(levelFromAnswers([ans(2, 'wrong'), ans(1, 'correct'), ans(2, 'wrong'), ans(1, 'correct')])).toBe('novice');
  });
  it('treats "I don\'t know" as not known', () => {
    expect(levelFromAnswers([ans(2, 'idk'), ans(1, 'idk'), ans(1, 'idk'), ans(1, 'idk')])).toBe('novice');
  });
  it('is novice with no answers', () => {
    expect(levelFromAnswers([])).toBe('novice');
  });
});

describe('pickQuestion', () => {
  it('picks the requested strand and difficulty', () => {
    const q = pickQuestion(placementQuestions, 'stats', 3, new Set(), () => 0)!;
    expect(q.strand).toBe('stats');
    expect(q.difficulty).toBe(3);
  });
  it('never repeats a question and falls back to the nearest difficulty', () => {
    const mediums = placementQuestions.filter((q) => q.strand === 'cell' && q.difficulty === 2).map((q) => q.id);
    const q = pickQuestion(placementQuestions, 'cell', 2, new Set(mediums), () => 0)!;
    expect(mediums).not.toContain(q.id);
    expect(q.difficulty).not.toBe(2);
  });
  it('returns null when the strand is exhausted', () => {
    const all = new Set(placementQuestions.map((q) => q.id));
    expect(pickQuestion(placementQuestions, 'cell', 2, all)).toBeNull();
  });
});

describe('placement session', () => {
  it('asks four questions per strand, starting at medium', () => {
    const first = startPlacement(strandIds, placementQuestions, () => 0);
    expect(byId[first.currentQuestionId!].difficulty).toBe(2);
    const s = run(() => 'correct');
    expect(s.answers).toHaveLength(strandIds.length * QUESTIONS_PER_STRAND);
    for (const strand of strandIds) {
      expect(s.answers.filter((a) => a.strand === strand)).toHaveLength(QUESTIONS_PER_STRAND);
    }
    expect(s.currentQuestionId).toBeNull();
  });

  it('never repeats a question', () => {
    const s = run((_, d) => (d === 3 ? 'wrong' : 'correct'));
    expect(new Set(s.answers.map((a) => a.questionId)).size).toBe(s.answers.length);
  });

  it('follows the staircase exactly: the pool is deep enough for every path', () => {
    const policies: ((s: StrandId, d: Difficulty) => Outcome)[] = [
      () => 'correct',
      () => 'wrong',
      (_, d) => (d === 3 ? 'wrong' : 'correct'),
      (_, d) => (d === 1 ? 'correct' : 'wrong'),
    ];
    for (const policy of policies) {
      const s = run(policy);
      for (const strand of strandIds) {
        const mine = s.answers.filter((a) => a.strand === strand);
        expect(mine[0].difficulty).toBe(2);
        for (let i = 1; i < mine.length; i++) {
          expect(mine[i].difficulty).toBe(stepDifficulty(mine[i - 1].difficulty, mine[i - 1].outcome));
        }
      }
    }
  });

  it('places an all-correct learner as proficient and an all-idk learner as novice', () => {
    const top = levelsByStrand(strandIds, run(() => 'correct').answers);
    const bottom = levelsByStrand(strandIds, run(() => 'idk').answers);
    for (const strand of strandIds) {
      expect(top[strand]).toBe('proficient');
      expect(bottom[strand]).toBe('novice');
    }
  });

  it('levels each strand independently', () => {
    const s = run((strand) => (strand === 'compbio' ? 'correct' : 'idk'));
    const levels = levelsByStrand(strandIds, s.answers);
    expect(levels.compbio).toBe('proficient');
    expect(levels.cell).toBe('novice');
  });
});

describe('placement pool', () => {
  it('has enough questions at each difficulty for every strand', () => {
    for (const strand of strandIds) {
      const count = (d: Difficulty) => placementQuestions.filter((q) => q.strand === strand && q.difficulty === d).length;
      expect(count(1)).toBeGreaterThanOrEqual(3);
      expect(count(2)).toBeGreaterThanOrEqual(2);
      expect(count(3)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('guessed answers', () => {
  it('scores a correct guess as not known', () => {
    expect(placementOutcome(2, 2, false)).toBe('correct');
    expect(placementOutcome(2, 2, true)).toBe('idk');
    expect(placementOutcome(1, 2, true)).toBe('wrong');
    expect(placementOutcome(null, 2, false)).toBe('idk');
  });

  it('a strand answered entirely by lucky guesses stays novice', () => {
    let s = startPlacement(strandIds, placementQuestions, () => 0);
    while (s.currentQuestionId) {
      const q = placementQuestions.find((p) => p.id === s.currentQuestionId)!;
      s = answerPlacement(s, placementQuestions, placementOutcome(q.answer, q.answer, true), () => 0, q.answer, true);
    }
    expect(s.answers.every((a) => a.guessed)).toBe(true);
    expect(new Set(Object.values(levelsByStrand(strandIds, s.answers)))).toEqual(new Set(['novice']));
  });
});
