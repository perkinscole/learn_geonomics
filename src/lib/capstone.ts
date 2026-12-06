import type { Capstone, Checkpoint } from '../content/types';

export interface StepProgress {
  /** What the learner entered: a choice index, typed text, a number, or notes. */
  answer: string;
  done: boolean;
}

export type CapstoneProgress = Record<string, StepProgress>;

const normalize = (s: string) => s.trim().toLowerCase().replace(/[\s._-]+/g, '');

/**
 * Whether an answer satisfies a checkpoint. Text is compared ignoring case,
 * spaces and punctuation; numbers must fall in the accepted range; reflection
 * notes only need to be more than a few words.
 */
export function checkAnswer(checkpoint: Checkpoint, answer: string): boolean {
  switch (checkpoint.type) {
    case 'choice':
      return answer !== '' && Number(answer) === checkpoint.answer;
    case 'text':
      return checkpoint.accept.some((a) => normalize(a) === normalize(answer));
    case 'number': {
      const cleaned = answer.replace(/,/g, '').trim();
      if (cleaned === '') return false;
      const n = Number(cleaned);
      return Number.isFinite(n) && n >= checkpoint.min && n <= checkpoint.max;
    }
    case 'reflect':
      return answer.trim().split(/\s+/).filter(Boolean).length >= 5;
  }
}

export function stepsDone(capstone: Capstone, progress: CapstoneProgress | undefined): number {
  return capstone.steps.filter((s) => progress?.[s.id]?.done).length;
}

/** Index of the first step not yet done, or the step count when the project is finished. */
export function currentStepIndex(capstone: Capstone, progress: CapstoneProgress | undefined): number {
  const i = capstone.steps.findIndex((s) => !progress?.[s.id]?.done);
  return i === -1 ? capstone.steps.length : i;
}
