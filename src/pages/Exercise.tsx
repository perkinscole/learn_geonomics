import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { exerciseById, exercises, lessonById, type Exercise as ExerciseData } from '../content';
import { Blocks } from '../components/Blocks';
import { CodeEditor } from '../components/CodeEditor';
import { RichText } from '../components/RichText';
import type { PyRunResult } from '../lib/pyHarness';
import { runPython, warmUp, type RunStatus } from '../lib/pyRunner';
import { useStore } from '../state/store';
import { DIFFICULTY_LABEL } from './Exercises';

function Results({ result, checked }: { result: PyRunResult; checked: boolean }) {
  const passedCount = result.tests.filter((t) => t.ok).length;
  return (
    <div className="space-y-4" aria-live="polite">
      {result.error && (
        <div>
          <h3 className="text-sm font-semibold text-rose-700 dark:text-rose-400">Error</h3>
          <pre className="mt-1 overflow-x-auto rounded-lg bg-rose-50 p-3 font-mono text-[13px] leading-relaxed text-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
            {result.error}
          </pre>
        </div>
      )}
      {result.stdout && (
        <div>
          <h3 className="text-sm font-semibold">Printed output</h3>
          <pre className="mt-1 max-h-60 overflow-auto rounded-lg bg-slate-100 p-3 font-mono text-[13px] leading-relaxed dark:bg-slate-800/70">
            {result.stdout}
          </pre>
        </div>
      )}
      {!result.error && !result.stdout && !checked && <p className="muted text-sm">The code ran and printed nothing.</p>}
      {checked && !result.error && (
        <div>
          <h3
            className={`text-sm font-semibold ${
              result.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {result.passed ? 'All tests passed' : `${passedCount} of ${result.tests.length} tests passed`}
          </h3>
          <ul className="mt-2 space-y-2 text-sm">
            {result.tests.map((t, i) => (
              <li key={i} className="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-800">
                <div className="flex items-baseline gap-2">
                  <span className={`font-semibold ${t.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                    {t.ok ? '✓ Pass' : '✗ Fail'}
                  </span>
                  <code className="min-w-0 break-all font-mono text-[13px]">{t.hidden ? 'Hidden test' : t.call}</code>
                </div>
                {!t.ok && !t.hidden && (
                  <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 font-mono text-[13px]">
                    {t.error ? (
                      <>
                        <dt className="muted font-sans">raised</dt>
                        <dd className="break-all">{t.error}</dd>
                      </>
                    ) : (
                      <>
                        <dt className="muted font-sans">expected</dt>
                        <dd className="break-all">{t.expected}</dd>
                        <dt className="muted font-sans">got</dt>
                        <dd className="break-all">{t.got}</dd>
                      </>
                    )}
                  </dl>
                )}
                {!t.ok && t.hidden && (
                  <p className="muted mt-1">A hidden input gave a wrong result. Think about edge cases the visible tests do not cover.</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ExerciseView({ exercise }: { exercise: ExerciseData }) {
  const { state, dispatch } = useStore();
  const saved = state.exerciseProgress[exercise.id];
  const [code, setCode] = useState(saved?.code ?? exercise.starterCode);
  const [status, setStatus] = useState<RunStatus | null>(null);
  const [result, setResult] = useState<{ data: PyRunResult; checked: boolean } | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const lesson = lessonById[exercise.lessonId];
  const next = exercises.find((e) => e.order === exercise.order + 1);

  useEffect(() => warmUp(), []);

  // Keep the latest code so it is there on return, without writing on every keystroke.
  useEffect(() => {
    if (code === (saved?.code ?? exercise.starterCode)) return;
    const t = setTimeout(() => dispatch({ type: 'exercise/save', exerciseId: exercise.id, code }), 600);
    return () => clearTimeout(t);
  }, [code]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (check: boolean) => {
    setFailure(null);
    setResult(null);
    try {
      const data = await runPython(code, check ? exercise.tests : [], check ? exercise.functionName : '', setStatus);
      setResult({ data, checked: check });
      if (check) dispatch({ type: 'exercise/attempt', exerciseId: exercise.id, code, passed: data.passed });
    } catch (e) {
      setFailure(e instanceof Error ? e.message : 'Python could not be started.');
    } finally {
      setStatus(null);
    }
  };

  const reset = () => {
    if (code !== exercise.starterCode && !window.confirm('Replace your code with the starter code?')) return;
    setCode(exercise.starterCode);
    setResult(null);
  };

  const busy = status !== null;
  return (
    <div className="space-y-6">
      <header>
        <p className="muted text-sm">
          <Link to="/code" className="hover:underline">
            Coding exercises
          </Link>{' '}
          · {exercise.order} of {exercises.length} · {DIFFICULTY_LABEL[exercise.difficulty]}
          {saved?.solvedAt && <span className="ml-2 font-semibold text-emerald-700 dark:text-emerald-400">Solved</span>}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{exercise.title}</h1>
        <p className="muted mt-1 text-sm">
          Practises the lesson{' '}
          <Link to={`/lesson/${lesson.id}`} className="text-teal-700 underline dark:text-teal-300">
            {lesson.title}
          </Link>
        </p>
      </header>

      <Blocks blocks={exercise.prompt} />

      <section className="space-y-3">
        <CodeEditor value={code} onChange={setCode} label={`Python code for ${exercise.title}`} />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" disabled={busy} onClick={() => void run(true)}>
            Check solution
          </button>
          <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => void run(false)}>
            Run
          </button>
          <button type="button" className="btn btn-secondary" disabled={busy} onClick={reset}>
            Reset
          </button>
          {status && (
            <span className="muted text-sm" role="status">
              {status === 'loading' ? 'Starting Python (a few seconds the first time)…' : 'Running…'}
            </span>
          )}
        </div>
        <p className="muted text-xs">
          Run executes your code and shows what it prints. Check solution also runs the tests. Tab indents; press Escape
          to leave the editor.
        </p>
      </section>

      {failure && (
        <div className="card border-rose-300 text-sm dark:border-rose-800" role="alert">
          <p className="font-semibold text-rose-700 dark:text-rose-400">Python could not be started</p>
          <p className="muted mt-1">{failure}</p>
        </div>
      )}

      {result && (
        <section className="card">
          <Results result={result.data} checked={result.checked} />
          {result.checked && result.data.passed && (
            <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {next ? (
                <Link to={`/code/${next.id}`} className="btn btn-primary">
                  Next exercise: {next.title}
                </Link>
              ) : (
                <Link to="/code" className="btn btn-primary">
                  All exercises
                </Link>
              )}
            </div>
          )}
        </section>
      )}

      <section className="card space-y-3">
        <h2 className="font-semibold">Stuck?</h2>
        {exercise.hints.slice(0, hintsShown).map((hint, i) => (
          <p key={i} className="text-[15px]">
            <span className="font-semibold">Hint {i + 1}.</span> <RichText text={hint} />
          </p>
        ))}
        <div className="flex flex-wrap gap-3">
          {hintsShown < exercise.hints.length && (
            <button type="button" className="btn btn-secondary" onClick={() => setHintsShown((n) => n + 1)}>
              Show {hintsShown === 0 ? 'a hint' : 'another hint'} ({exercise.hints.length - hintsShown} left)
            </button>
          )}
          {(hintsShown >= exercise.hints.length || saved?.solvedAt) && !showSolution && (
            <button type="button" className="btn btn-secondary" onClick={() => setShowSolution(true)}>
              {saved?.solvedAt ? 'Compare with a reference solution' : 'Show a solution'}
            </button>
          )}
        </div>
        {showSolution && (
          <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 font-mono text-[13px] leading-relaxed dark:bg-slate-800/70">
            {exercise.solution}
          </pre>
        )}
      </section>
    </div>
  );
}

export default function Exercise() {
  const { id = '' } = useParams();
  const exercise = exerciseById[id];
  if (!exercise) {
    return (
      <div className="card">
        <h1 className="text-lg font-semibold">Exercise not found</h1>
        <Link to="/code" className="btn btn-primary mt-4">
          All exercises
        </Link>
      </div>
    );
  }
  return <ExerciseView key={exercise.id} exercise={exercise} />;
}
