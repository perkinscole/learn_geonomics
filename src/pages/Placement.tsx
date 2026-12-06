import { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { questionById, strands } from '../content';
import { placementOutcome, totalQuestions } from '../lib/placement';
import { useStore } from '../state/store';

const DIFFICULTY_LABEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' } as const;

/** Stable shuffled order of choice indices for one question. */
function shuffledIndices(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function Placement() {
  const { state, dispatch } = useStore();
  const { session, result } = state.placement;
  const question = session?.currentQuestionId ? questionById[session.currentQuestionId] : undefined;
  const [selected, setSelected] = useState<number | null>(null);
  const order = useMemo(() => shuffledIndices(question?.choices.length ?? 0), [question?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session || !question) return <Navigate to={result ? '/results' : '/'} replace />;

  const total = totalQuestions(session);
  const number = session.answers.length + 1;
  const strand = strands.find((s) => s.id === question.strand)!;

  const submit = (choice: number | null, guessed = false) => {
    dispatch({
      type: 'placement/answer',
      outcome: placementOutcome(choice, question.answer, guessed),
      selected: choice,
      guessed,
    });
    setSelected(null);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="muted flex items-center justify-between text-sm">
          <span>
            Question {number} of {total}
          </span>
          <span>
            {strand.short} · {DIFFICULTY_LABEL[question.difficulty]}
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={session.answers.length}
          aria-label="Placement progress"
        >
          <div
            className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400"
            style={{ width: `${(session.answers.length / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="card">
        <h1 className="text-lg font-medium leading-snug">{question.prompt}</h1>
        <div className="mt-4 space-y-2" role="radiogroup" aria-label="Answer choices">
          {order.map((i) => {
            const active = selected === i;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(i)}
                className={`block w-full rounded-lg border px-4 py-3 text-left text-[15px] transition-colors ${
                  active
                    ? 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950'
                    : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                {question.choices[i].text}
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" disabled={selected === null} onClick={() => submit(selected)}>
            I know this
          </button>
          <button type="button" className="btn btn-secondary" disabled={selected === null} onClick={() => submit(selected, true)}>
            It's a guess
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => submit(null)}>
            I don't know
          </button>
        </div>
      </div>

      <p className="muted text-sm">
        Pick <strong>It's a guess</strong> when you are choosing by elimination or by how the options are worded: a right guess is not counted as knowing the material. Answers are not marked during placement. You can review every question with explanations on the results screen.
        Progress is saved, so you can leave and come back.
      </p>
    </div>
  );
}
