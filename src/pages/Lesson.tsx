import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { conceptById, exercises, lessonById, lessons, questionById, strands, type Lesson as LessonData } from '../content';
import { Blocks } from '../components/Blocks';
import { MasteryBar } from '../components/MasteryBar';
import { QuestionCard } from '../components/QuestionCard';
import { RichText } from '../components/RichText';
import { needsRemediation, nextLessonInStrand, prerequisiteLessonFor, summarizeChecks } from '../lib/lessons';
import { PRIOR_SCORE, type Outcome } from '../lib/mastery';
import { researchUnlockRequirement } from '../lib/path';
import { useProgress } from '../state/selectors';
import { useStore } from '../state/store';

type Phase = 'read' | 'checks' | 'summary' | 'challenge' | 'challenge-summary';

const trackName = (lesson: LessonData) =>
  lesson.strand === 'research' ? 'Research skills' : strands.find((s) => s.id === lesson.strand)!.name;

/** Offer shown when a concept has been missed twice in a row. */
function PrerequisiteOffer({ conceptId, lessonId }: { conceptId: string; lessonId: string }) {
  const { state } = useStore();
  if (!needsRemediation(state.mastery[conceptId])) return null;
  const concept = conceptById[conceptId];
  const pre = prerequisiteLessonFor(conceptId, conceptById, lessons, lessonId);
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm dark:border-amber-700 dark:bg-amber-950/40">
      <p>
        You've missed <strong className="font-semibold">{concept?.name ?? 'this concept'}</strong> twice in a row.
        {pre ? ' A simpler lesson covers what it builds on:' : ' It may help to reread the explanation above before continuing.'}
      </p>
      {pre && (
        <Link to={`/lesson/${pre.id}`} className="mt-1 inline-block font-medium text-teal-700 underline dark:text-teal-300">
          {pre.title}
        </Link>
      )}
    </div>
  );
}

/** Coding exercises that practise this lesson, if any. */
function PracticeLinks({ lessonId }: { lessonId: string }) {
  const { state } = useStore();
  const mine = exercises.filter((e) => e.lessonId === lessonId);
  if (mine.length === 0) return null;
  return (
    <section className="card">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Practise in code</h2>
      <ul className="mt-2 space-y-1.5 text-[15px]">
        {mine.map((e) => (
          <li key={e.id}>
            <Link to={`/code/${e.id}`} className="text-teal-700 underline dark:text-teal-300">
              {e.title}
            </Link>
            {state.exerciseProgress[e.id]?.solvedAt && <span className="muted ml-2 text-sm">Solved</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Quiz(props: {
  lesson: LessonData;
  questionIds: string[];
  heading: string;
  onDone: (outcomes: Outcome[]) => void;
}) {
  const { lesson, questionIds, heading, onDone } = props;
  const { dispatch } = useStore();
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const question = questionById[questionIds[index]];
  const last = index === questionIds.length - 1;

  return (
    <section className="space-y-3">
      <div className="muted flex items-center justify-between text-sm">
        <span className="font-medium">{heading}</span>
        <span>
          Question {index + 1} of {questionIds.length}
        </span>
      </div>
      <QuestionCard
        key={question.id}
        question={question}
        nextLabel={last ? 'See results' : 'Next question'}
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
          if (last) onDone(outcomes);
          else setIndex(index + 1);
          window.scrollTo({ top: 0 });
        }}
        afterFeedback={<PrerequisiteOffer conceptId={question.conceptId} lessonId={lesson.id} />}
      />
    </section>
  );
}

function ConceptMastery({ lesson }: { lesson: LessonData }) {
  const { state } = useStore();
  return (
    <div className="space-y-3">
      {lesson.conceptIds.map((id) => {
        const score = state.mastery[id]?.score ?? PRIOR_SCORE;
        return (
          <div key={id}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{conceptById[id]?.name ?? id}</span>
              <span className="muted tabular-nums">{Math.round(score * 100)}%</span>
            </div>
            <MasteryBar score={score} label={`${conceptById[id]?.name ?? id} mastery`} />
          </div>
        );
      })}
    </div>
  );
}

function LessonView({ lesson, startAtChecks }: { lesson: LessonData; startAtChecks: boolean }) {
  const { state, dispatch } = useStore();
  const [phase, setPhase] = useState<Phase>(startAtChecks ? 'checks' : 'read');
  const [checkRun, setCheckRun] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [challengeOutcomes, setChallengeOutcomes] = useState<Outcome[]>([]);
  const next = nextLessonInStrand(lessons, lesson.id);
  const summary = summarizeChecks(outcomes);
  const challengeSummary = summarizeChecks(challengeOutcomes);
  const struggling = lesson.conceptIds.filter((id) => needsRemediation(state.mastery[id]));

  const go = (p: Phase) => {
    setPhase(p);
    window.scrollTo({ top: 0 });
  };

  const header = (
    <header>
      <p className="muted text-sm">
        <Link to="/learn" className="hover:underline">
          {trackName(lesson)}
        </Link>{' '}
        · Lesson {lesson.order} · {lesson.minutes} min
      </p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{lesson.title}</h1>
    </header>
  );

  if (phase === 'read') {
    return (
      <article className="space-y-8">
        {header}
        <p className="muted -mt-4">{lesson.summary}</p>
        <Blocks blocks={lesson.body} />

        {lesson.analogy && (
          <section className="card space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">CS analogy</h2>
            <p className="text-[15.5px] leading-relaxed">
              <RichText text={lesson.analogy.text} />
            </p>
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <h3 className="text-sm font-semibold">Where it breaks down</h3>
              <p className="mt-1 text-[15.5px] leading-relaxed">
                <RichText text={lesson.analogy.breaksDown} />
              </p>
            </div>
          </section>
        )}

        <section className="card">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Worked example</h2>
          <h3 className="mb-3 mt-1 text-lg font-semibold">{lesson.workedExample.title}</h3>
          <Blocks blocks={lesson.workedExample.blocks} />
        </section>

        <PracticeLinks lessonId={lesson.id} />

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary" onClick={() => go('checks')}>
            Start check questions ({lesson.checks.length})
          </button>
          <Link to="/learn" className="btn btn-secondary">
            Back to lessons
          </Link>
        </div>
      </article>
    );
  }

  if (phase === 'checks') {
    return (
      <div className="space-y-6">
        {header}
        {startAtChecks && checkRun === 0 && (
          <p className="muted text-sm">
            You skipped ahead to the questions.{' '}
            <button type="button" className="text-teal-700 underline dark:text-teal-300" onClick={() => go('read')}>
              Read the lesson first
            </button>{' '}
            if they feel unfamiliar.
          </p>
        )}
        <Quiz
          key={checkRun}
          lesson={lesson}
          heading="Check questions"
          questionIds={lesson.checks.map((q) => q.id)}
          onDone={(result) => {
            const s = summarizeChecks(result);
            setOutcomes(result);
            if (s.passed) {
              dispatch({ type: 'lesson/complete', lessonId: lesson.id, correct: s.correct, total: s.total, aced: s.aced });
            }
            go('summary');
          }}
        />
      </div>
    );
  }

  if (phase === 'challenge') {
    return (
      <div className="space-y-6">
        {header}
        <Quiz
          lesson={lesson}
          heading="Challenge questions"
          questionIds={lesson.challenge.map((q) => q.id)}
          onDone={(result) => {
            const s = summarizeChecks(result);
            setChallengeOutcomes(result);
            dispatch({ type: 'lesson/challenge', lessonId: lesson.id, correct: s.correct, total: s.total });
            go('challenge-summary');
          }}
        />
      </div>
    );
  }

  const inChallenge = phase === 'challenge-summary';
  const shown = inChallenge ? challengeSummary : summary;
  return (
    <div className="space-y-6">
      {header}
      <section className="card">
        <h2 className="text-lg font-semibold">
          {inChallenge ? 'Challenge' : 'Checks'}: {shown.correct} of {shown.total} correct
        </h2>
        <p className="muted mt-1 text-sm">
          {inChallenge
            ? shown.aced
              ? 'You handled the hard version. This material is solid.'
              : 'Challenge questions are meant to stretch. Missed concepts will come back in review.'
            : shown.aced
              ? 'Every question right. You can take a harder set, or move on quickly.'
              : shown.passed
                ? 'The lesson is marked complete. Concepts you missed stay flagged as shaky and will come back in review.'
                : 'Not complete yet: a lesson counts as done once at least half the checks are right. Reread it, or try the simpler lesson suggested below, then retry.'}
        </p>
        <div className="mt-5">
          <ConceptMastery lesson={lesson} />
        </div>
      </section>

      {struggling.length > 0 && (
        <section className="card border-amber-300 dark:border-amber-700">
          <h2 className="font-semibold">Build up the basics first</h2>
          <p className="muted mt-1 text-sm">These concepts were missed twice in a row. A simpler lesson may help:</p>
          <ul className="mt-3 space-y-2 text-sm">
            {struggling.map((id) => {
              const pre = prerequisiteLessonFor(id, conceptById, lessons, lesson.id);
              return (
                <li key={id}>
                  <span className="font-medium">{conceptById[id]?.name}</span>
                  {pre ? (
                    <>
                      {' → '}
                      <Link to={`/lesson/${pre.id}`} className="text-teal-700 underline dark:text-teal-300">
                        {pre.title}
                      </Link>
                    </>
                  ) : (
                    <span className="muted"> → reread this lesson's explanation</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <PracticeLinks lessonId={lesson.id} />

      <section className="flex flex-wrap gap-3">
        {!inChallenge && summary.aced && lesson.challenge.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={() => go('challenge')}>
            Take the challenge ({lesson.challenge.length} harder questions)
          </button>
        )}
        {!inChallenge && summary.aced && next && (
          <Link to={`/lesson/${next.id}?mode=check`} className="btn btn-secondary">
            Skip ahead: test out of "{next.title}"
          </Link>
        )}
        {next && ((summary.passed && !summary.aced) || inChallenge) && (
          <Link to={`/lesson/${next.id}`} className="btn btn-primary">
            Next lesson: {next.title}
          </Link>
        )}
        {!inChallenge && !summary.aced && (
          <>
            <button type="button" className="btn btn-secondary" onClick={() => go('read')}>
              Reread the lesson
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCheckRun((n) => n + 1);
                go('checks');
              }}
            >
              Retry the checks
            </button>
          </>
        )}
        {!inChallenge && summary.aced && next && (
          <Link to={`/lesson/${next.id}`} className="btn btn-secondary">
            Next lesson
          </Link>
        )}
        <Link to="/learn" className="btn btn-secondary">
          All lessons
        </Link>
      </section>
    </div>
  );
}

export default function Lesson() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const progress = useProgress();
  const lesson = lessonById[id];

  if (!lesson) {
    return (
      <div className="card">
        <h1 className="text-lg font-semibold">Lesson not found</h1>
        <Link to="/learn" className="btn btn-primary mt-4">
          All lessons
        </Link>
      </div>
    );
  }

  if (lesson.strand === 'research' && !progress.isResearchUnlocked(lesson.order)) {
    const need = researchUnlockRequirement(lesson.order) - progress.strandDone;
    return (
      <div className="card">
        <h1 className="text-lg font-semibold">{lesson.title}</h1>
        <p className="muted mt-1 text-sm">
          This research skills lesson unlocks after {need} more strand lesson{need === 1 ? '' : 's'}.
        </p>
        <Link to="/learn" className="btn btn-primary mt-4">
          All lessons
        </Link>
      </div>
    );
  }

  const startAtChecks = params.get('mode') === 'check';
  return <LessonView key={`${lesson.id}:${startAtChecks}`} lesson={lesson} startAtChecks={startAtChecks} />;
}
