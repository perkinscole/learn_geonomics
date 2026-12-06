import { Link } from 'react-router-dom';
import { capstones } from '../content';
import { stepsDone } from '../lib/capstone';
import { useStore } from '../state/store';

export default function Projects() {
  const { state } = useStore();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Capstone projects</h1>
        <p className="muted mt-1 text-sm">
          Guided mini-projects on real public data. Each takes about an hour, runs mostly in public databases in your
          browser, and has a checkpoint after every step.
        </p>
      </div>
      <ol className="space-y-3">
        {capstones.map((c) => {
          const done = stepsDone(c, state.capstoneProgress[c.id]);
          return (
            <li key={c.id}>
              <Link to={`/projects/${c.id}`} className="card block hover:border-teal-600 dark:hover:border-teal-400">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-semibold">
                    {c.order}. {c.title}
                  </h2>
                  <span className="muted ml-auto text-xs">
                    {done === c.steps.length ? 'Complete' : `${done} of ${c.steps.length} steps`} · about {c.minutes} min
                  </span>
                </div>
                <p className="muted mt-1 text-sm">{c.summary}</p>
                <p className="muted mt-2 text-xs">Uses: {c.sources.map((s) => s.name).join(', ')}</p>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
