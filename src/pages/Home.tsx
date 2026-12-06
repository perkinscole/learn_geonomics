import { Link, useNavigate } from 'react-router-dom';
import { strands } from '../content';
import { QUESTIONS_PER_STRAND } from '../lib/placement';
import { useStore } from '../state/store';

export default function Home() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const { session, result } = state.placement;
  const total = strands.length * QUESTIONS_PER_STRAND;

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
            <h2 className="text-lg font-semibold">Placement complete</h2>
            <p className="muted mt-1 text-sm">Your levels and learning path are ready.</p>
            <Link to="/results" className="btn btn-primary mt-4">
              View results and path
            </Link>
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
            <button type="button" onClick={begin} className="btn btn-primary mt-4">
              Start placement
            </button>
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
