import { Link, useNavigate } from 'react-router-dom';
import { concepts, lessonById, levelInfo, questionById, strands } from '../content';
import type { Level } from '../content';
import { meanScore } from '../lib/mastery';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

const LEVELS: Level[] = ['novice', 'developing', 'proficient'];

const levelBadge: Record<Level, string> = {
  novice: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  developing: 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200',
  proficient: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
};

const outcomeLabel = { correct: 'Correct', wrong: 'Incorrect', idk: "Didn't know" } as const;
const outcomeClass = {
  correct: 'text-emerald-700 dark:text-emerald-400',
  wrong: 'text-rose-700 dark:text-rose-400',
  idk: 'text-slate-500 dark:text-slate-400',
} as const;

export default function Results() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const result = state.placement.result;
  const { path } = useProgress();

  if (!result) {
    return (
      <div className="card">
        <h1 className="text-lg font-semibold">No placement results yet</h1>
        <p className="muted mt-1 text-sm">Take the placement quiz to get your levels and a learning path.</p>
        <Link to="/" className="btn btn-primary mt-4">
          Go to start
        </Link>
      </div>
    );
  }

  const retake = () => {
    if (!window.confirm('Retake the placement quiz? Your current levels will be replaced when you finish.')) return;
    dispatch({ type: 'placement/retake' });
    navigate('/placement');
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">Your placement results</h1>
        <p className="muted mt-1 text-sm">
          Completed {new Date(result.completedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}.
        </p>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
          {LEVELS.map((level) => (
            <div key={level} className="card p-4">
              <dt>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${levelBadge[level]}`}>
                  {levelInfo[level].label}
                </span>
              </dt>
              <dd className="muted mt-2">{levelInfo[level].meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Learning path</h2>
        <p className="muted mt-1 text-sm">
          Each strand starts at the lesson marked "Start here". Lessons marked "Tested out" are skipped but stay
          available.
        </p>
        <div className="mt-4 space-y-4">
          {strands.map((strand) => {
            const level = result.levels[strand.id];
            const mine = result.answers.filter((a) => a.strand === strand.id);
            const right = mine.filter((a) => a.outcome === 'correct').length;
            const idk = mine.filter((a) => a.outcome === 'idk').length;
            const strandConcepts = concepts.filter((c) => c.strand === strand.id).map((c) => c.id);
            const mastery = Math.round(meanScore(state.mastery, strandConcepts) * 100);
            return (
              <article key={strand.id} className="card">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-semibold">{strand.name}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${levelBadge[level]}`}>
                    {levelInfo[level].label}
                  </span>
                </div>
                <p className="muted mt-1 text-sm">
                  {right} of {mine.length} correct{idk > 0 ? `, ${idk} not known or guessed` : ''} · estimated mastery{' '}
                  {mastery}%
                </p>
                <ol className="mt-3 space-y-1.5">
                  {path[strand.id].map((item) => {
                    const lesson = lessonById[item.lessonId];
                    const skipped = item.status === 'tested-out';
                    const label = item.status === 'start' ? 'Start here' : item.status === 'completed' ? 'Done' : null;
                    return (
                      <li key={item.lessonId} className="flex items-baseline gap-3 text-sm">
                        <span className="w-5 shrink-0 text-right tabular-nums text-slate-400">{lesson.order}</span>
                        <Link
                          to={`/lesson/${lesson.id}`}
                          className={`hover:underline ${skipped ? 'text-slate-400 line-through dark:text-slate-500' : ''}`}
                        >
                          {lesson.title}
                        </Link>
                        {label && (
                          <span className="shrink-0 rounded bg-teal-700 px-1.5 py-0.5 text-xs font-semibold text-white dark:bg-teal-400 dark:text-slate-950">
                            {label}
                          </span>
                        )}
                        {skipped && <span className="shrink-0 text-xs text-slate-400">Tested out</span>}
                        <span className="muted ml-auto shrink-0 text-xs">{lesson.minutes} min</span>
                      </li>
                    );
                  })}
                </ol>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Review your answers</h2>
        <div className="mt-3 space-y-2">
          {result.answers.map((a, i) => {
            const q = questionById[a.questionId];
            if (!q) return null;
            const strand = strands.find((s) => s.id === a.strand)!;
            return (
              <details key={a.questionId} className="card p-0">
                <summary className="flex cursor-pointer items-baseline gap-3 px-4 py-3 text-sm">
                  <span className="w-5 shrink-0 text-right tabular-nums text-slate-400">{i + 1}</span>
                  <span className="min-w-0 flex-1">{q.prompt}</span>
                  <span className={`shrink-0 font-medium ${outcomeClass[a.outcome]}`}>{a.guessed ? (a.outcome === 'idk' ? 'Guessed right, not counted' : 'Guessed wrong') : outcomeLabel[a.outcome]}</span>
                </summary>
                <div className="border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
                  <p className="muted text-xs">{strand.name}</p>
                  <ul className="mt-2 space-y-2">
                    {q.choices.map((c, ci) => {
                      const isAnswer = ci === q.answer;
                      const isMine = a.selected === ci;
                      return (
                        <li key={ci}>
                          <div className={isAnswer ? 'font-medium text-emerald-700 dark:text-emerald-400' : ''}>
                            {isAnswer ? '✓ ' : isMine ? '✗ ' : ''}
                            {c.text}
                            {isMine && <span className="muted font-normal"> (your answer)</span>}
                          </div>
                          {(isAnswer || isMine) && <div className="muted mt-0.5">{c.explanation}</div>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-secondary" onClick={retake}>
          Retake placement
        </button>
      </section>
    </div>
  );
}
