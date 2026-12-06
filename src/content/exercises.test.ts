import { loadPyodide } from 'pyodide';
import { beforeAll, describe, expect, it } from 'vitest';
import { PY_HARNESS, type PyRunResult, type PyTest } from '../lib/pyHarness';
import { conceptById, exercises, lessonById } from './index';

// Runs the real Python checker (the same harness the browser uses) under Node.

let run: (code: string, tests: PyTest[], fn: string) => PyRunResult;

beforeAll(async () => {
  const py = await loadPyodide();
  py.runPython(PY_HARNESS);
  const fn = py.globals.get('_run');
  run = (code, tests, name) => JSON.parse(fn(code, JSON.stringify(tests), name));
});

describe('exercise definitions', () => {
  it('are ordered, uniquely named and tied to real lessons and concepts', () => {
    expect(exercises.map((e) => e.order)).toEqual(exercises.map((_, i) => i + 1));
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    for (let i = 1; i < exercises.length; i++) {
      expect(exercises[i].difficulty, exercises[i].id).toBeGreaterThanOrEqual(exercises[i - 1].difficulty);
    }
    for (const e of exercises) {
      expect(lessonById[e.lessonId], `${e.id} lesson`).toBeDefined();
      expect(conceptById[e.conceptId], `${e.id} concept`).toBeDefined();
      expect(lessonById[e.lessonId].conceptIds, `${e.id} concept in lesson`).toContain(e.conceptId);
      expect(e.tests.some((t) => t.hidden), `${e.id} hidden test`).toBe(true);
      expect(e.tests.some((t) => !t.hidden), `${e.id} visible test`).toBe(true);
      expect(e.hints.length, `${e.id} hints`).toBeGreaterThan(0);
    }
  });
});

describe('exercise checker', () => {
  it('passes every reference solution', () => {
    for (const e of exercises) {
      const result = run(e.solution, e.tests, e.functionName);
      expect(result.error, e.id).toBeNull();
      expect(result.tests.filter((t) => !t.ok), e.id).toEqual([]);
      expect(result.passed, e.id).toBe(true);
    }
  });

  it('does not pass the starter code', () => {
    for (const e of exercises) {
      const result = run(e.starterCode, e.tests, e.functionName);
      expect(result.error, e.id).toBeNull();
      expect(result.passed, e.id).toBe(false);
    }
  });

  it('reports syntax and runtime errors with a traceback', () => {
    const e = exercises[0];
    expect(run('def broken(:\n  pass', e.tests, e.functionName).error).toContain('SyntaxError');
    expect(run('x = 1 / 0', e.tests, e.functionName).error).toContain('ZeroDivisionError');
    expect(run('x = 1', e.tests, e.functionName).error).toBe(`Define a function named ${e.functionName}.`);
  });

  it('reports an exception inside a test call as a failed test', () => {
    const result = run('def gc_content(seq):\n    return 1 / len(seq)', [{ call: 'gc_content("")', expected: '0.0' }], 'gc_content');
    expect(result.error).toBeNull();
    expect(result.tests[0].ok).toBe(false);
    expect(result.tests[0].error).toContain('ZeroDivisionError');
  });

  it('captures printed output and compares floats with tolerance', () => {
    const result = run('print("hello")\ndef f():\n    return 0.1 + 0.2', [{ call: 'f()', expected: '0.3' }], 'f');
    expect(result.stdout).toBe('hello\n');
    expect(result.passed).toBe(true);
  });

  it('accepts a list where a tuple is expected but not a wrong type', () => {
    expect(run('def f():\n    return [[1, "A"]]', [{ call: 'f()', expected: '[(1, "A")]' }], 'f').passed).toBe(true);
    expect(run('def f():\n    return "3"', [{ call: 'f()', expected: '3' }], 'f').passed).toBe(false);
  });
});
