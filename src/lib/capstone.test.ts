import { describe, expect, it } from 'vitest';
import type { Capstone, Checkpoint } from '../content/types';
import { checkAnswer, currentStepIndex, stepsDone } from './capstone';

describe('checkAnswer', () => {
  it('checks a choice by index and rejects an empty answer', () => {
    const c: Checkpoint = { type: 'choice', prompt: '', answer: 0, choices: [] };
    expect(checkAnswer(c, '0')).toBe(true);
    expect(checkAnswer(c, '1')).toBe(false);
    expect(checkAnswer(c, '')).toBe(false);
  });
  it('compares text ignoring case, spaces and punctuation', () => {
    const c: Checkpoint = { type: 'text', prompt: '', accept: ['TCF7L2', 'c.1477C>T'], explanation: '' };
    expect(checkAnswer(c, ' tcf7l2 ')).toBe(true);
    expect(checkAnswer(c, 'TCF7-L2')).toBe(true);
    expect(checkAnswer(c, 'C.1477 c>t')).toBe(true);
    expect(checkAnswer(c, 'TCF7')).toBe(false);
    expect(checkAnswer(c, '')).toBe(false);
  });
  it('accepts numbers inside the range, with thousands separators', () => {
    const c: Checkpoint = { type: 'number', prompt: '', min: 1.2, max: 1.6, explanation: '' };
    expect(checkAnswer(c, '1.37')).toBe(true);
    expect(checkAnswer(c, '1.2')).toBe(true);
    expect(checkAnswer(c, '1.7')).toBe(false);
    expect(checkAnswer(c, 'about 1.4')).toBe(false);
    expect(checkAnswer(c, '')).toBe(false);
    expect(checkAnswer({ ...c, min: 1000, max: 2000 }, '1,500')).toBe(true);
  });
  it('needs at least a few words for a reflection', () => {
    const c: Checkpoint = { type: 'reflect', prompt: '', guidance: '' };
    expect(checkAnswer(c, 'ok')).toBe(false);
    expect(checkAnswer(c, 'Most pathogenic GRN variants remove protein.')).toBe(true);
  });
});

describe('progress helpers', () => {
  const reflect: Checkpoint = { type: 'reflect', prompt: '', guidance: '' };
  const capstone = {
    steps: [
      { id: 'a', title: '', blocks: [], checkpoint: reflect },
      { id: 'b', title: '', blocks: [], checkpoint: reflect },
    ],
  } as unknown as Capstone;
  it('counts done steps and finds the current one', () => {
    expect(stepsDone(capstone, undefined)).toBe(0);
    expect(currentStepIndex(capstone, undefined)).toBe(0);
    const one = { a: { answer: 'x', done: true } };
    expect(stepsDone(capstone, one)).toBe(1);
    expect(currentStepIndex(capstone, one)).toBe(1);
    expect(currentStepIndex(capstone, { ...one, b: { answer: 'y', done: true } })).toBe(2);
  });
});
