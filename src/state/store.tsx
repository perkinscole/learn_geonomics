import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { exerciseById, lessonById, placementQuestions, strandIds } from '../content';
import type { Difficulty } from '../content';
import { recordAnswer, type Outcome } from '../lib/mastery';
import { answerPlacement, isComplete, levelsByStrand, startPlacement } from '../lib/placement';
import { enrollShaky, recordActivity, scheduleReview, toDay } from '../lib/review';
import { emptyState, loadState, saveState, type AppState } from '../lib/storage';

type Action =
  | { type: 'placement/start' }
  | { type: 'placement/answer'; outcome: Outcome; selected: number | null; guessed?: boolean }
  | { type: 'placement/retake' }
  | { type: 'answer/record'; questionId: string; conceptId: string; difficulty: Difficulty; outcome: Outcome }
  | { type: 'lesson/complete'; lessonId: string; correct: number; total: number; aced: boolean }
  | { type: 'lesson/challenge'; lessonId: string; correct: number; total: number }
  | { type: 'exercise/save'; exerciseId: string; code: string }
  | { type: 'exercise/attempt'; exerciseId: string; code: string; passed: boolean }
  | { type: 'capstone/step'; capstoneId: string; stepId: string; answer: string; done: boolean }
  | { type: 'state/replace'; state: AppState }
  | { type: 'state/reset' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'placement/start':
      return {
        ...state,
        placement: { ...state.placement, session: startPlacement(strandIds, placementQuestions) },
      };
    case 'placement/answer': {
      const current = state.placement.session;
      if (!current) return state;
      const session = answerPlacement(current, placementQuestions, action.outcome, Math.random, action.selected, action.guessed);
      if (!isComplete(session) && session.currentQuestionId) {
        return { ...state, placement: { ...state.placement, session } };
      }
      // Finished: compute levels and seed concept mastery from the answers.
      const now = new Date().toISOString();
      const mastery = session.answers.reduce(
        (map, a) => recordAnswer(map, a.conceptId, a.difficulty, a.outcome, now),
        state.mastery,
      );
      return {
        ...state,
        mastery,
        activity: recordActivity(state.activity, toDay(new Date())),
        placement: {
          session: null,
          result: { completedAt: now, levels: levelsByStrand(strandIds, session.answers), answers: session.answers },
        },
      };
    }
    case 'placement/retake':
      return { ...state, placement: { session: startPlacement(strandIds, placementQuestions), result: null } };
    case 'answer/record': {
      const date = new Date();
      const now = date.toISOString();
      const today = toDay(date);
      const prev = state.questionLog[action.questionId];
      const updated = recordAnswer(state.mastery, action.conceptId, action.difficulty, action.outcome, now);
      const concept = updated[action.conceptId];
      return {
        ...state,
        activity: recordActivity(state.activity, today),
        mastery: {
          ...updated,
          [action.conceptId]: { ...concept, review: scheduleReview(concept.review, action.outcome, today) },
        },
        questionLog: {
          ...state.questionLog,
          [action.questionId]: { seen: (prev?.seen ?? 0) + 1, lastSeen: now, lastOutcome: action.outcome },
        },
      };
    }
    case 'lesson/complete': {
      const prev = state.lessonProgress[action.lessonId];
      const conceptIds = lessonById[action.lessonId]?.conceptIds ?? [];
      return {
        ...state,
        mastery: enrollShaky(state.mastery, conceptIds, toDay(new Date())),
        lessonProgress: {
          ...state.lessonProgress,
          [action.lessonId]: {
            ...prev,
            completedAt: prev?.completedAt ?? new Date().toISOString(),
            checkCorrect: action.correct,
            checkTotal: action.total,
            aced: action.aced || !!prev?.aced,
          },
        },
      };
    }
    case 'lesson/challenge': {
      const prev = state.lessonProgress[action.lessonId];
      if (!prev) return state;
      return {
        ...state,
        lessonProgress: {
          ...state.lessonProgress,
          [action.lessonId]: { ...prev, challenge: { correct: action.correct, total: action.total } },
        },
      };
    }
    case 'exercise/save': {
      const prev = state.exerciseProgress[action.exerciseId];
      return {
        ...state,
        exerciseProgress: {
          ...state.exerciseProgress,
          [action.exerciseId]: { attempts: prev?.attempts ?? 0, solvedAt: prev?.solvedAt ?? null, code: action.code },
        },
      };
    }
    case 'exercise/attempt': {
      const prev = state.exerciseProgress[action.exerciseId];
      const date = new Date();
      const firstSolve = action.passed && !prev?.solvedAt;
      const exercise = exerciseById[action.exerciseId];
      return {
        ...state,
        activity: recordActivity(state.activity, toDay(date)),
        // Solving an exercise for the first time counts as a correct answer on its concept.
        mastery:
          firstSolve && exercise
            ? recordAnswer(state.mastery, exercise.conceptId, exercise.difficulty, 'correct', date.toISOString())
            : state.mastery,
        exerciseProgress: {
          ...state.exerciseProgress,
          [action.exerciseId]: {
            code: action.code,
            attempts: (prev?.attempts ?? 0) + 1,
            solvedAt: prev?.solvedAt ?? (action.passed ? date.toISOString() : null),
          },
        },
      };
    }
    case 'capstone/step': {
      const prev = state.capstoneProgress[action.capstoneId] ?? {};
      const wasDone = !!prev[action.stepId]?.done;
      return {
        ...state,
        activity: action.done && !wasDone ? recordActivity(state.activity, toDay(new Date())) : state.activity,
        capstoneProgress: {
          ...state.capstoneProgress,
          [action.capstoneId]: {
            ...prev,
            // Once a step is done it stays done, even if the notes are edited later.
            [action.stepId]: { answer: action.answer, done: wasDone || action.done },
          },
        },
      };
    }
    case 'state/replace':
      return action.state;
    case 'state/reset':
      return emptyState();
  }
}

interface Store {
  state: AppState;
  dispatch: (action: Action) => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadState());
  useEffect(() => saveState(state), [state]);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
