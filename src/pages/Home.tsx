import { Link, useNavigate } from 'react-router-dom';
import { lessonById, strands } from '../content';
import { useProgress } from '../state/selectors';
import { QUESTIONS_PER_STRAND } from '../lib/placement';
import { useStore } from '../state/store';

export default function Home() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const { session, result } = state.placement;
  const total = strands.length * QUESTIONS_PER_STRAND;
  const { nextLessonId } = useProgress();
  const nextLesson = nextLessonId ? lessonById[nextLessonId] : null;

  const begin = () => {
    dispatch({ type: 'placement/start' });
    navigate('/placement');
  };

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Biomedical research foundations, for programmers</h1>
        <p className="muted mt-2 max-w-2xl">
          A course that builds from DNA and proteins to GWAS and RNA-seq, aimed at computational work on neurodegeneration
          and diabetes. It adapts to what you already know.
        </p>
      </section>

      <section className="card">
        {result ? (
          <>
            <h2 className="text-lg font-semibold">{nextLesson ? 'Next recommended lesson' : 'All strand lessons done'}</h2>
            {nextLesson ? (
              <p className="mt-1">
                {nextLesson.title} <span className="muted text-sm">· {nextLesson.minutes} min</span>
              </p>
            ) : (
              <p className="muted mt-1 text-sm">You have completed or tested out of every strand lesson.</p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              {nextLesson && (
                <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary">
                  Start lesson
                </Link>
              )}
              <Link to="/learn" className="btn btn-secondary">
                All lessons
              </Link>
              <Link to="/results" className="btn btn-secondary">
                Placement results
              </Link>
            </div>
          </>
        ) : session ? (
          <>
            <h2 className="text-lg font-semibold">Placement in progress</h2>
            <p className="muted mt-1 text-sm">
              {session.answers.length} of {total} questions answered.
            </p>
            <Link to="/placement" className="btn btn-primary mt-4">
              Continue placement
            </Link>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold">Start with the placement quiz</h2>
            <p className="muted mt-1 text-sm">
              {total} questions, about 10 to 15 minutes. Questions get harder or easier as you answer. If you don't know
              an answer, say so instead of guessing: it gives a more accurate starting point.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={begin} className="btn btn-primary">
                Start placement
              </button>
              <Link to="/learn" className="btn btn-secondary">
                Browse lessons without placement
              </Link>
            </div>
          </>
        )}
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Six strands</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {strands.map((s) => (
            <li key={s.id} className="card p-4">
              <div className="font-medium">{s.name}</div>
              <div className="muted mt-0.5 text-sm">{s.description}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
