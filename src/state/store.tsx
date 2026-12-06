import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { placementQuestions, strandIds } from '../content';
import type { Difficulty } from '../content';
import { recordAnswer, type Outcome } from '../lib/mastery';
import { answerPlacement, isComplete, levelsByStrand, startPlacement } from '../lib/placement';
import { emptyState, loadState, saveState, type AppState } from '../lib/storage';

type Action =
  | { type: 'placement/start' }
  | { type: 'placement/answer'; outcome: Outcome; selected: number | null }
  | { type: 'placement/retake' }
  | { type: 'answer/record'; questionId: string; conceptId: string; difficulty: Difficulty; outcome: Outcome }
  | { type: 'lesson/complete'; lessonId: string; correct: number; total: number; aced: boolean }
  | { type: 'lesson/challenge'; lessonId: string; correct: number; total: number }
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
      const session = answerPlacement(current, placementQuestions, action.outcome, Math.random, action.selected);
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
        placement: {
          session: null,
          result: { completedAt: now, levels: levelsByStrand(strandIds, session.answers), answers: session.answers },
        },
      };
    }
    case 'placement/retake':
      return { ...state, placement: { session: startPlacement(strandIds, placementQuestions), result: null } };
    case 'answer/record': {
      const now = new Date().toISOString();
      const prev = state.questionLog[action.questionId];
      return {
        ...state,
        mastery: recordAnswer(state.mastery, action.conceptId, action.difficulty, action.outcome, now),
        questionLog: {
          ...state.questionLog,
          [action.questionId]: { seen: (prev?.seen ?? 0) + 1, lastSeen: now, lastOutcome: action.outcome },
        },
      };
    }
    case 'lesson/complete': {
      const prev = state.lessonProgress[action.lessonId];
      return {
        ...state,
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
