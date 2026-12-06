import { useMemo, useState, type ReactNode } from 'react';
import type { Question } from '../content';
import type { Outcome } from '../lib/mastery';
import { RichText } from './RichText';

function shuffledIndices(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

interface Props {
  question: Question;
  /** Called once, as soon as the learner commits to an answer. */
  onAnswer: (outcome: Outcome, selected: number | null) => void;
  /** Called when the learner moves on after reading the feedback. */
  onNext: () => void;
  nextLabel: string;
  /** Extra content under the feedback, such as a prerequisite offer. */
  afterFeedback?: ReactNode;
}

/** One multiple-choice question with immediate feedback. Remount (via `key`) per question. */
export function QuestionCard({ question, onAnswer, onNext, nextLabel, afterFeedback }: Props) {
  const order = useMemo(() => shuffledIndices(question.choices.length), [question.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<Outcome | null>(null);

  const submit = (choice: number | null) => {
    const outcome: Outcome = choice === null ? 'idk' : choice === question.answer ? 'correct' : 'wrong';
    setSelected(choice);
    setResult(outcome);
    onAnswer(outcome, choice);
  };

  return (
    <div className="card">
      <h3 className="text-[17px] font-medium leading-snug">
        <RichText text={question.prompt} />
      </h3>
      <div className="mt-4 space-y-2" role="radiogroup" aria-label="Answer choices">
        {order.map((i) => {
          const choice = question.choices[i];
          const isAnswer = i === question.answer;
          const isMine = selected === i;
          let cls = 'border-slate-300 dark:border-slate-700';
          if (result) {
            if (isAnswer) cls = 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50';
            else if (isMine) cls = 'border-rose-500 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40';
            else cls = 'border-slate-200 opacity-70 dark:border-slate-800';
          } else if (isMine) {
            cls = 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950';
          } else {
            cls += ' hover:bg-slate-50 dark:hover:bg-slate-800';
          }
          return (
            <div key={i}>
              <button
                type="button"
                role="radio"
                aria-checked={isMine}
                disabled={!!result}
                onClick={() => setSelected(i)}
                className={`block w-full rounded-lg border px-4 py-3 text-left text-[15px] transition-colors ${cls}`}
              >
                {result && isAnswer && <span className="mr-1.5 font-semibold text-emerald-700 dark:text-emerald-400">✓</span>}
                {result && isMine && !isAnswer && <span className="mr-1.5 font-semibold text-rose-700 dark:text-rose-400">✗</span>}
                <RichText text={choice.text} />
              </button>
              {result && (isAnswer || isMine) && (
                <p className="muted mt-1.5 px-1 text-sm">
                  <RichText text={choice.explanation} />
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!result ? (
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" disabled={selected === null} onClick={() => submit(selected)}>
            Check answer
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => submit(null)}>
            I don't know
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4" aria-live="polite">
          <p
            className={`text-sm font-semibold ${
              result === 'correct' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {result === 'correct' ? 'Correct' : result === 'idk' ? 'Here is the answer' : 'Not quite'}
          </p>
          {afterFeedback}
          <button type="button" className="btn btn-primary" onClick={onNext}>
            {nextLabel}
          </button>
        </div>
      )}
    </div>
  );
}
