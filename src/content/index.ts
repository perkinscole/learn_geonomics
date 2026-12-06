// Single entry point for course content. UI and logic import from here only.
import { concepts } from './concepts';
import { lessons } from './lessons';
import { placementQuestions } from './questions/placement';
import type { Concept, LessonMeta, Question } from './types';

export * from './types';
export { strands, strandIds, levelInfo } from './strands';
export { concepts, lessons, placementQuestions };

export const questions: Question[] = [...placementQuestions];

export const conceptById: Record<string, Concept> = Object.fromEntries(concepts.map((c) => [c.id, c]));
export const lessonById: Record<string, LessonMeta> = Object.fromEntries(lessons.map((l) => [l.id, l]));
export const questionById: Record<string, Question> = Object.fromEntries(questions.map((q) => [q.id, q]));
