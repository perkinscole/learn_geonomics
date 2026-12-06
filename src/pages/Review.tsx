import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { conceptById, lessons, questions, type Question } from '../content';
import { QuestionCard } from '../components/QuestionCard';
import { PRIOR_SCORE, type Outcome } from '../lib/mastery';
import { daysBetween, dueConcepts, nextDueDate, pickReviewQuestion, toDay } from '../lib/review';
import { useStore } from '../state/store';

const PRACTICE_SIZE = 5;

function formatDay(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
}

/** Shown under the feedback: when this concept comes back. */
function NextDue({ conceptId }: { conceptId: string }) {
  const { state } = useStore();
  const due = state.mastery[conceptId]?.review?.due;
  if (!due) return null;
  const days = daysBetween(toDay(new Date()), due);
  return (
    <p className="muted text-sm">
      <span className="font-medium">{conceptById[conceptId]?.name}</span> comes back{' '}
      {days <= 1 ? 'tomorrow' : `in ${days} days`}.
    </p>
  );
}

function Session({ items, title, onExit }: { items: Question[]; title: string; onExit: () => void }) {
  const { dispatch } = useStore();
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);

  if (index >= items.length) {
    const correct = outcomes.filter((o) => o === 'correct').length;
    return (
      <div className="card">
        <h2 className="text-lg font-semibold">
          {title} done: {correct} of {items.length} correct
        </h2>
        <p className="muted mt-1 text-sm">
          Concepts you got right move further out. Ones you missed come back tomorrow.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Back to dashboard
          </Link>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            Review queue
          </button>
        </div>
      </div>
    );
  }

  const question = items[index];
  const home = lessons.find((l) => l.conceptIds.includes(question.conceptId));
  return (
    <section className="space-y-3">
      <div className="muted flex items-center justify-between text-sm">
        <span className="font-medium">{conceptById[question.conceptId]?.name}</span>
        <span>
          {index + 1} of {items.length}
        </span>
      </div>
      <QuestionCard
        key={question.id}
        question={question}
        nextLabel={index === items.length - 1 ? 'Finish' : 'Next'}
        onAnswer={(outcome) => {
          setOutcomes((o) => [...o, outcome]);
          dispatch({
            type: 'answer/record',
            questionId: question.id,
            conceptId: question.conceptId,
            difficulty: question.difficulty,
            outcome,
          });
        }}
        onNext={() => {
          setIndex(index + 1);
          window.scrollTo({ top: 0 });
        }}
        afterFeedback={
          <div className="space-y-1">
            <NextDue conceptId={question.conceptId} />
            {home && (
              <p className="muted text-sm">
                From the lesson{' '}
                <Link to={`/lesson/${home.id}`} className="text-teal-700 underline dark:text-teal-300">
                  {home.title}
                </Link>
              </p>
            )}
          </div>
        }
      />
    </section>
  );
}

export default function Review() {
  const { state } = useStore();
  const today = toDay(new Date());
  // The session's questions are fixed when it starts, so answering does not reshuffle the queue.
  const [session, setSession] = useState<{ title: string; items: Question[] } | null>(null);

  const due = useMemo(() => dueConcepts(state.mastery, today), [state.mastery, today]);
  const upcoming = nextDueDate(state.mastery, today);
  const scheduled = Object.values(state.mastery).filter((m) => m.review).length;

  const build = (conceptIds: string[]): Question[] =>
    conceptIds
      .map((id) => pickReviewQuestion(id, questions, state.questionLog, state.mastery[id]?.score ?? PRIOR_SCORE))
      .filter((q): q is Question => !!q);

  // Practice set: the weakest concepts you have already answered questions on.
  const weakest = Object.entries(state.mastery)
    .filter(([, m]) => m.attempts > 0)
    .sort((a, b) => a[1].score - b[1].score)
    .slice(0, PRACTICE_SIZE)
    .map(([id]) => id);

  if (session) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-semibold tracking-tight">{session.title}</h1>
        <Session items={session.items} title={session.title} onExit={() => setSession(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Review</h1>
        <p className="muted mt-1 text-sm">
          Concepts you missed or left shaky come back here on a spacing schedule: tomorrow first, then after 3 days, a
          week, and longer each time you get them right.
        </p>
      </div>

      <section className="card">
        {due.length > 0 ? (
          <>
            <h2 className="text-lg font-semibold">
              {due.length} concept{due.length === 1 ? '' : 's'} due today
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {due.map((d) => (
                <li key={d.conceptId} className="flex items-baseline justify-between gap-3">
                  <span>{conceptById[d.conceptId]?.name ?? d.conceptId}</span>
                  <span className="muted shrink-0 text-xs">
                    {d.overdueDays > 0 ? `${d.overdueDays} day${d.overdueDays === 1 ? '' : 's'} overdue` : 'due today'}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-primary mt-4"
              onClick={() => setSession({ title: "Today's review", items: build(due.map((d) => d.conceptId)) })}
            >
              Start review
            </button>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold">Nothing due today</h2>
            <p className="muted mt-1 text-sm">
              {upcoming
                ? `Next review: ${formatDay(upcoming)}. ${scheduled} concept${scheduled === 1 ? ' is' : 's are'} on the schedule.`
                : 'No concepts are scheduled yet. They are added when you miss a question in a lesson or finish a lesson with a concept still shaky.'}
            </p>
          </>
        )}
      </section>

      {due.length === 0 && weakest.length > 0 && (
        <section className="card">
          <h2 className="font-semibold">Extra practice</h2>
          <p className="muted mt-1 text-sm">
            One question on each of your {weakest.length} weakest concepts. Correct answers here do not move scheduled
            reviews later; misses bring the concept back tomorrow.
          </p>
          <button
            type="button"
            className="btn btn-secondary mt-4"
            onClick={() => setSession({ title: 'Extra practice', items: build(weakest) })}
          >
            Practice weakest concepts
          </button>
        </section>
      )}
    </div>
  );
}
