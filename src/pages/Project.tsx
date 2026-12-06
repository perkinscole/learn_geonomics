import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { capstoneById, lessonById, type Capstone } from '../content';
import { Blocks } from '../components/Blocks';
import { CheckpointCard } from '../components/CheckpointCard';
import { currentStepIndex, stepsDone } from '../lib/capstone';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

function ProjectView({ capstone }: { capstone: Capstone }) {
  const { state, dispatch } = useStore();
  const { completed } = useProgress();
  const progress = state.capstoneProgress[capstone.id];
  const [open, setOpen] = useState(() => Math.min(currentStepIndex(capstone, progress), capstone.steps.length - 1));
  const done = stepsDone(capstone, progress);
  const finished = done === capstone.steps.length;

  return (
    <div className="space-y-6">
      <header>
        <p className="muted text-sm">
          <Link to="/projects" className="hover:underline">
            Capstone projects
          </Link>{' '}
          · about {capstone.minutes} min · {done} of {capstone.steps.length} steps done
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{capstone.title}</h1>
      </header>

      <Blocks blocks={capstone.intro} />

      <section className="card grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <h2 className="font-semibold">Data sources</h2>
          <ul className="mt-1.5 space-y-1">
            {capstone.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer noopener" className="text-teal-700 underline dark:text-teal-300">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Worth doing first</h2>
          <ul className="mt-1.5 space-y-1">
            {capstone.lessonIds.map((id) => (
              <li key={id}>
                <Link to={`/lesson/${id}`} className="text-teal-700 underline dark:text-teal-300">
                  {lessonById[id].title}
                </Link>
                {completed.has(id) && <span className="muted ml-2">Done</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ol className="space-y-3">
        {capstone.steps.map((step, i) => {
          const saved = progress?.[step.id];
          const isOpen = open === i;
          return (
            <li key={step.id} className="card p-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-baseline gap-3 px-5 py-4 text-left"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center self-center rounded-full text-xs font-semibold ${
                    saved?.done
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {saved?.done ? '✓' : i + 1}
                </span>
                <span className="min-w-0 flex-1 font-semibold">{step.title}</span>
                <span className="muted shrink-0 text-xs">{isOpen ? 'Hide' : 'Show'}</span>
              </button>
              {isOpen && (
                <div className="space-y-5 border-t border-slate-200 px-5 py-5 dark:border-slate-800">
                  <Blocks blocks={step.blocks} />
                  <CheckpointCard
                    key={step.id}
                    checkpoint={step.checkpoint}
                    saved={saved}
                    onSave={(answer, isDone) =>
                      dispatch({ type: 'capstone/step', capstoneId: capstone.id, stepId: step.id, answer, done: isDone })
                    }
                  />
                  {saved?.done && i < capstone.steps.length - 1 && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setOpen(i + 1);
                        requestAnimationFrame(() =>
                          document.getElementById(`step-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                        );
                      }}
                    >
                      Next step
                    </button>
                  )}
                </div>
              )}
              <span id={`step-${i + 1}`} className="block scroll-mt-28" />
            </li>
          );
        })}
      </ol>

      {finished && (
        <section className="card border-emerald-600 dark:border-emerald-500">
          <h2 className="text-lg font-semibold">Project complete</h2>
          <div className="mt-3">
            <Blocks blocks={capstone.wrapUp} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/projects" className="btn btn-primary">
              All projects
            </Link>
            <Link to="/resources" className="btn btn-secondary">
              Where to go next
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default function Project() {
  const { id = '' } = useParams();
  const capstone = capstoneById[id];
  if (!capstone) {
    return (
      <div className="card">
        <h1 className="text-lg font-semibold">Project not found</h1>
        <Link to="/projects" className="btn btn-primary mt-4">
          All projects
        </Link>
      </div>
    );
  }
  return <ProjectView key={capstone.id} capstone={capstone} />;
}
