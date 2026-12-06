import { Link } from 'react-router-dom';
import { concepts, lessonById, lessons, levelInfo, strands } from '../content';
import { MasteryBar } from '../components/MasteryBar';
import { meanScore } from '../lib/mastery';
import { researchUnlockRequirement, type PathStatus } from '../lib/path';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

const statusLabel: Record<PathStatus, string> = {
  completed: 'Done',
  'tested-out': 'Tested out',
  start: 'Next',
  upcoming: '',
};

function StatusTag({ status }: { status: PathStatus }) {
  if (status === 'upcoming') return null;
  const cls =
    status === 'start'
      ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
      : status === 'completed'
        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
  return <span className={`shrink-0 rounded px-1.5 py-0.5 text-xs font-semibold ${cls}`}>{statusLabel[status]}</span>;
}

export default function Learn() {
  const { state } = useStore();
  const progress = useProgress();
  const research = lessons.filter((l) => l.strand === 'research');

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">Lessons</h1>
        {progress.placed ? (
          <p className="muted mt-1 text-sm">
            Each strand resumes at the lesson marked "Next". Every lesson is open, including ones you tested out of.
          </p>
        ) : (
          <p className="muted mt-1 text-sm">
            You haven't taken the placement quiz, so every strand starts at its first lesson.{' '}
            <Link to="/" className="text-teal-700 underline dark:text-teal-300">
              Take the placement quiz
            </Link>{' '}
            to skip what you already know.
          </p>
        )}
      </section>

      <div className="space-y-4">
        {strands.map((strand) => {
          const ids = concepts.filter((c) => c.strand === strand.id).map((c) => c.id);
          const score = meanScore(state.mastery, ids);
          return (
            <section key={strand.id} className="card">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-semibold">{strand.name}</h2>
                {progress.placed && (
                  <span className="muted text-xs">Placed: {levelInfo[progress.levels[strand.id]].label}</span>
                )}
                <span className="muted ml-auto text-xs tabular-nums">Mastery {Math.round(score * 100)}%</span>
              </div>
              <div className="mt-2">
                <MasteryBar score={score} label={`${strand.name} mastery`} />
              </div>
              <ol className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {progress.path[strand.id].map((item) => {
                  const lesson = lessonById[item.lessonId];
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={`/lesson/${lesson.id}`}
                        className="flex items-baseline gap-3 py-2 text-sm hover:text-teal-700 dark:hover:text-teal-300"
                      >
                        <span className="w-4 shrink-0 text-right tabular-nums text-slate-400">{lesson.order}</span>
                        <span className="min-w-0 flex-1">{lesson.title}</span>
                        <StatusTag status={item.status} />
                        <span className="muted w-12 shrink-0 text-right text-xs">{lesson.minutes} min</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <section className="card">
          <h2 className="font-semibold">Research skills</h2>
          <p className="muted mt-1 text-sm">
            Practical skills that unlock as you work through the strands: a new lesson for every two strand lessons you
            complete or test out of. You have {progress.strandDone} so far.
          </p>
          <ol className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {research.map((lesson) => {
              const unlocked = progress.isResearchUnlocked(lesson.order);
              const done = progress.completed.has(lesson.id);
              const row = (
                <>
                  <span className="w-4 shrink-0 text-right tabular-nums text-slate-400">{lesson.order}</span>
                  <span className="min-w-0 flex-1">{lesson.title}</span>
                  {done && <StatusTag status="completed" />}
                  {!unlocked && (
                    <span className="muted shrink-0 text-xs">
                      Locked: {researchUnlockRequirement(lesson.order) - progress.strandDone} more
                    </span>
                  )}
                  <span className="muted w-12 shrink-0 text-right text-xs">{lesson.minutes} min</span>
                </>
              );
              return (
                <li key={lesson.id}>
                  {unlocked ? (
                    <Link
                      to={`/lesson/${lesson.id}`}
                      className="flex items-baseline gap-3 py-2 text-sm hover:text-teal-700 dark:hover:text-teal-300"
                    >
                      {row}
                    </Link>
                  ) : (
                    <div className="flex items-baseline gap-3 py-2 text-sm text-slate-400 dark:text-slate-500">{row}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
