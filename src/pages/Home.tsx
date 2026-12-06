import { Link, useNavigate } from 'react-router-dom';
import { capstones, concepts, exercises, lessonById, lessons, levelInfo, strands } from '../content';
import { stepsDone } from '../lib/capstone';
import { MasteryBar } from '../components/MasteryBar';
import { MASTERED, meanScore } from '../lib/mastery';
import { QUESTIONS_PER_STRAND } from '../lib/placement';
import { currentStreak, dueConcepts, nextDueDate, toDay } from '../lib/review';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

function Welcome({ total, onBegin }: { total: number; onBegin: () => void }) {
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
        <h2 className="text-lg font-semibold">Start with the placement quiz</h2>
        <p className="muted mt-1 text-sm">
          {total} questions, about 10 to 15 minutes. Questions get harder or easier as you answer. If you don't know an
          answer, say so instead of guessing: it gives a more accurate starting point.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={onBegin} className="btn btn-primary">
            Start placement
          </button>
          <Link to="/learn" className="btn btn-secondary">
            Browse lessons without placement
          </Link>
        </div>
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

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="card p-4">
      <div className="muted text-xs font-semibold uppercase tracking-wide">{label}</div>
      <div className="mt-1 text-3xl font-semibold tabular-nums">{value}</div>
      <div className="muted mt-1 text-sm">{detail}</div>
    </div>
  );
}

export default function Home() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const progress = useProgress();
  const { session, result } = state.placement;
  const total = strands.length * QUESTIONS_PER_STRAND;
  const today = toDay(new Date());

  const begin = () => {
    dispatch({ type: 'placement/start' });
    navigate('/placement');
  };
  const retake = () => {
    if (!window.confirm('Retake the placement quiz? Your levels will be replaced when you finish. Lesson progress is kept.')) return;
    dispatch({ type: 'placement/retake' });
    navigate('/placement');
  };

  const started =
    !!result ||
    !!session ||
    progress.completed.size > 0 ||
    Object.keys(state.mastery).length > 0 ||
    Object.keys(state.exerciseProgress).length > 0 ||
    Object.keys(state.capstoneProgress).length > 0;
  if (!started) return <Welcome total={total} onBegin={begin} />;

  const due = dueConcepts(state.mastery, today);
  const upcoming = nextDueDate(state.mastery, today);
  const streak = currentStreak(state.activity, today);
  const activeToday = state.activity.lastActiveDay === today;
  const nextLesson = progress.nextLessonId ? lessonById[progress.nextLessonId] : null;
  const research = lessons.filter((l) => l.strand === 'research');
  const nextResearch = research.find((l) => !progress.completed.has(l.id) && progress.isResearchUnlocked(l.order));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>

      {session && (
        <section className="card border-teal-600 dark:border-teal-400">
          <h2 className="font-semibold">Placement in progress</h2>
          <p className="muted mt-1 text-sm">
            {session.answers.length} of {total} questions answered.
          </p>
          <Link to="/placement" className="btn btn-primary mt-3">
            Continue placement
          </Link>
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-3">
        <Stat
          label="Review due today"
          value={String(due.length)}
          detail={
            due.length > 0
              ? `concept${due.length === 1 ? '' : 's'} waiting`
              : upcoming
                ? `next on ${upcoming.slice(5).replace('-', '/')}`
                : 'nothing scheduled'
          }
        />
        <Stat
          label="Streak"
          value={`${streak} day${streak === 1 ? '' : 's'}`}
          detail={
            streak === 0
              ? 'answer one question to start'
              : activeToday
                ? `longest ${state.activity.longest}`
                : 'answer a question today to keep it'
          }
        />
        <Stat
          label="Lessons done"
          value={`${progress.completed.size}`}
          detail={`of ${lessons.length}${progress.strandDone > progress.completed.size ? ', plus tested out' : ''}`}
        />
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="card">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Next lesson</h2>
          {nextLesson ? (
            <>
              <p className="mt-1 font-medium">{nextLesson.title}</p>
              <p className="muted text-sm">
                {strands.find((s) => s.id === nextLesson.strand)?.name} · {nextLesson.minutes} min
              </p>
              <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary mt-3">
                Start lesson
              </Link>
            </>
          ) : (
            <p className="muted mt-1 text-sm">Every strand lesson is completed or tested out.</p>
          )}
        </div>
        <div className="card">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Daily review</h2>
          <p className="mt-1 font-medium">
            {due.length > 0 ? `${due.length} concept${due.length === 1 ? '' : 's'} due` : 'Nothing due today'}
          </p>
          <p className="muted text-sm">
            {due.length > 0 ? `About ${Math.max(1, Math.round(due.length * 0.75))} min` : 'Missed and shaky concepts come back here.'}
          </p>
          <Link to="/review" className={`btn mt-3 ${due.length > 0 ? 'btn-primary' : 'btn-secondary'}`}>
            {due.length > 0 ? 'Start review' : 'Open review'}
          </Link>
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold">Mastery by strand</h2>
        <div className="mt-4 space-y-4">
          {strands.map((strand) => {
            const ids = concepts.filter((c) => c.strand === strand.id).map((c) => c.id);
            const score = meanScore(state.mastery, ids);
            const mastered = ids.filter((id) => (state.mastery[id]?.score ?? 0) >= MASTERED).length;
            return (
              <div key={strand.id}>
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                  <span className="font-medium">{strand.name}</span>
                  <span className="muted tabular-nums">
                    {result ? `${levelInfo[result.levels[strand.id]].label} · ` : ''}
                    {mastered} of {ids.length} concepts mastered · {Math.round(score * 100)}%
                  </span>
                </div>
                <MasteryBar score={score} label={`${strand.name} mastery`} />
              </div>
            );
          })}
        </div>
        <p className="muted mt-4 text-sm">
          Mastery is tracked per concept and updated on every answer. A concept counts as mastered at 80%.
        </p>
      </section>

      <section className="card">
        <h2 className="font-semibold">Research skills</h2>
        <p className="muted mt-1 text-sm">
          {research.filter((l) => progress.completed.has(l.id)).length} of {research.length} done.{' '}
          {nextResearch ? `Open now: ${nextResearch.title}.` : 'The next one unlocks as you complete strand lessons.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {nextResearch && (
            <Link to={`/lesson/${nextResearch.id}`} className="btn btn-secondary">
              Open lesson
            </Link>
          )}
          <Link to="/learn" className="btn btn-secondary">
            All lessons
          </Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="card">
          <h2 className="font-semibold">Coding exercises</h2>
          <p className="muted mt-1 text-sm">
            {exercises.filter((e) => state.exerciseProgress[e.id]?.solvedAt).length} of {exercises.length} solved. Python
            in the browser, checked automatically.
          </p>
          <Link to="/code" className="btn btn-secondary mt-3">
            Open exercises
          </Link>
        </div>
        <div className="card">
          <h2 className="font-semibold">Capstone projects</h2>
          <p className="muted mt-1 text-sm">
            {capstones.filter((c) => stepsDone(c, state.capstoneProgress[c.id]) === c.steps.length).length} of{' '}
            {capstones.length} complete. Guided work on real public data.
          </p>
          <Link to="/projects" className="btn btn-secondary mt-3">
            Open projects
          </Link>
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold">Placement</h2>
        <p className="muted mt-1 text-sm">
          {result
            ? `Taken ${new Date(result.completedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}. Retaking replaces your levels and updates concept mastery; lesson progress is kept.`
            : 'Not taken yet. It sets a level per strand and skips lessons you already know.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {result ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={retake}>
                Retake placement
              </button>
              <Link to="/results" className="btn btn-secondary">
                View results
              </Link>
            </>
          ) : (
            !session && (
              <button type="button" className="btn btn-primary" onClick={begin}>
                Take placement
              </button>
            )
          )}
        </div>
      </section>
    </div>
  );
}
