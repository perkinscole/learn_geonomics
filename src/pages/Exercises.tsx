import { Link } from 'react-router-dom';
import { exercises, lessonById } from '../content';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

export const DIFFICULTY_LABEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' } as const;

export default function Exercises() {
  const { state } = useStore();
  const { completed } = useProgress();
  const solved = exercises.filter((e) => state.exerciseProgress[e.id]?.solvedAt).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Coding exercises</h1>
        <p className="muted mt-1 text-sm">
          Small bioinformatics problems in Python, run in your browser and checked automatically. They are ordered from
          easiest to hardest, and each one practises a lesson. {solved} of {exercises.length} solved.
        </p>
      </div>
      <ol className="space-y-3">
        {exercises.map((e) => {
          const progress = state.exerciseProgress[e.id];
          const lesson = lessonById[e.lessonId];
          return (
            <li key={e.id}>
              <Link to={`/code/${e.id}`} className="card flex items-start gap-4 p-4 hover:border-teal-600 dark:hover:border-teal-400">
                <span className="mt-0.5 w-5 shrink-0 text-right tabular-nums text-slate-400">{e.order}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{e.title}</span>
                  <span className="muted mt-0.5 block text-sm">
                    {DIFFICULTY_LABEL[e.difficulty]} · practises "{lesson.title}"
                    {completed.has(lesson.id) ? '' : ' (lesson not done yet)'}
                  </span>
                </span>
                {progress?.solvedAt ? (
                  <span className="shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                    Solved
                  </span>
                ) : progress && progress.attempts > 0 ? (
                  <span className="muted shrink-0 text-xs">In progress</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
