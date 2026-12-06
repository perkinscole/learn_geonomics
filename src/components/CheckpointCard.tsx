import { useState } from 'react';
import type { Checkpoint } from '../content';
import { checkAnswer, type StepProgress } from '../lib/capstone';
import { RichText } from './RichText';

interface Props {
  checkpoint: Checkpoint;
  saved: StepProgress | undefined;
  onSave: (answer: string, done: boolean) => void;
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-teal-400';

/** The question at the end of a capstone step. Remount (via `key`) per step. */
export function CheckpointCard({ checkpoint, saved, onSave }: Props) {
  const [answer, setAnswer] = useState(saved?.answer ?? '');
  const [misses, setMisses] = useState(0);
  const [lastWrong, setLastWrong] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const done = !!saved?.done;
  const correctNow = done && checkAnswer(checkpoint, saved?.answer ?? '');

  const submit = () => {
    const ok = checkAnswer(checkpoint, answer);
    if (ok) {
      setLastWrong(null);
      onSave(answer, true);
    } else {
      setMisses((n) => n + 1);
      setLastWrong(answer);
      onSave(answer, false);
    }
  };

  const reveal = () => {
    setRevealed(true);
    onSave(answer, true);
  };

  const explanation =
    checkpoint.type === 'choice'
      ? checkpoint.choices[checkpoint.answer].explanation
      : checkpoint.type === 'reflect'
        ? checkpoint.guidance
        : checkpoint.explanation;

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Checkpoint</div>
      <p className="mt-1 font-medium">
        <RichText text={checkpoint.prompt} />
      </p>

      <div className="mt-3">
        {checkpoint.type === 'choice' && (
          <div className="space-y-2" role="radiogroup" aria-label="Answer choices">
            {checkpoint.choices.map((c, i) => {
              const picked = answer === String(i);
              const showRight = done && i === checkpoint.answer;
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={picked}
                  disabled={done}
                  onClick={() => setAnswer(String(i))}
                  className={`block w-full rounded-lg border px-3 py-2.5 text-left text-[15px] ${
                    showRight
                      ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                      : picked
                        ? 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950'
                        : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                  }`}
                >
                  {showRight && <span className="mr-1.5 font-semibold text-emerald-700 dark:text-emerald-400">✓</span>}
                  <RichText text={c.text} />
                </button>
              );
            })}
          </div>
        )}
        {(checkpoint.type === 'text' || checkpoint.type === 'number') && (
          <input
            type="text"
            inputMode={checkpoint.type === 'number' ? 'decimal' : 'text'}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && answer.trim() && submit()}
            aria-label="Your answer"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className={`${inputClass} max-w-xs font-mono`}
          />
        )}
        {checkpoint.type === 'reflect' && (
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={5}
            aria-label="Your notes"
            placeholder="Write your answer here. It is saved on this device."
            className={inputClass}
          />
        )}
      </div>

      {lastWrong !== null && !done && (
        <p className="mt-3 text-sm text-rose-700 dark:text-rose-400" role="status">
          {checkpoint.type === 'choice' ? (
            <RichText text={checkpoint.choices[Number(lastWrong)]?.explanation ?? 'Choose an answer first.'} />
          ) : checkpoint.type === 'reflect' ? (
            'Write at least a sentence before saving.'
          ) : (
            'That is not what the database should show. Recheck the record and try again.'
          )}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {(!done || checkpoint.type === 'reflect') && (
          <button type="button" className="btn btn-primary" disabled={answer.trim() === ''} onClick={submit}>
            {checkpoint.type === 'reflect' ? (done ? 'Update notes' : 'Save notes') : 'Check'}
          </button>
        )}
        {!done && misses > 0 && checkpoint.type !== 'reflect' && (
          <button type="button" className="btn btn-secondary" onClick={reveal}>
            Show the answer and continue
          </button>
        )}
        {done && (
          <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            {checkpoint.type === 'reflect' ? 'Saved' : correctNow && !revealed ? 'Correct' : 'Answer shown'}
          </span>
        )}
      </div>

      {done && (
        <div className="mt-3 border-t border-slate-200 pt-3 text-[15px] dark:border-slate-800">
          {checkpoint.type === 'reflect' && <div className="text-sm font-semibold">Compare with</div>}
          {checkpoint.type === 'text' && !correctNow && (
            <div className="text-sm font-semibold">Answer: {checkpoint.accept[0]}</div>
          )}
          <p className="mt-1">
            <RichText text={explanation} />
          </p>
        </div>
      )}
    </div>
  );
}
