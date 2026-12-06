// Single entry point for course content. UI and logic import from here only.
import { capstones } from './capstones';
import { concepts } from './concepts';
import { exercises } from './exercises';
import { biochemGlossary } from './glossary/biochem';
import { cellGlossary } from './glossary/cell';
import { compbioGlossary } from './glossary/compbio';
import { geneticsGlossary } from './glossary/genetics';
import { methodsGlossary } from './glossary/methods';
import { researchGlossary } from './glossary/research';
import { statsGlossary } from './glossary/stats';
import { biochemLessons } from './lessons/biochem';
import { cellLessons } from './lessons/cell';
import { compbioLessons } from './lessons/compbio';
import { geneticsLessons } from './lessons/genetics';
import { methodsLessons } from './lessons/methods';
import { researchLessons } from './lessons/research';
import { statsLessons } from './lessons/stats';
import { placementQuestions } from './questions/placement';
import { resources } from './resources';
import type { Capstone, Concept, Exercise, GlossaryEntry, Lesson, LessonQuestion, Question, QuestionPool } from './types';

export * from './types';
export { strands, strandIds, levelInfo } from './strands';
export { capstones, concepts, exercises, placementQuestions, resources };

/** Every lesson, strand by strand, then the research-skills track. To add a track file, list it here. */
export const lessons: Lesson[] = [
  ...cellLessons,
  ...geneticsLessons,
  ...biochemLessons,
  ...statsLessons,
  ...methodsLessons,
  ...compbioLessons,
  ...researchLessons,
];

const fromLesson = (lesson: Lesson, list: LessonQuestion[], pool: QuestionPool): Question[] =>
  list.map((q) => ({ ...q, strand: lesson.strand, pool }));

export const lessonQuestions: Question[] = lessons.flatMap((l) => [
  ...fromLesson(l, l.checks, 'check'),
  ...fromLesson(l, l.challenge, 'challenge'),
]);

export const questions: Question[] = [...placementQuestions, ...lessonQuestions];

// Glossary files are merged; when two tracks define the same id, the first one listed wins.
const glossarySources: GlossaryEntry[] = [
  ...cellGlossary,
  ...geneticsGlossary,
  ...biochemGlossary,
  ...statsGlossary,
  ...methodsGlossary,
  ...compbioGlossary,
  ...researchGlossary,
];

export const glossary: GlossaryEntry[] = (() => {
  const byId = new Map<string, GlossaryEntry>();
  for (const e of glossarySources) if (!byId.has(e.id)) byId.set(e.id, e);
  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
})();

const glossaryLookup: Map<string, GlossaryEntry> = (() => {
  const map = new Map<string, GlossaryEntry>();
  const add = (key: string, e: GlossaryEntry) => {
    const k = key.trim().toLowerCase();
    if (k && !map.has(k)) map.set(k, e);
  };
  for (const e of glossary) add(e.id, e);
  for (const e of glossary) add(e.name, e);
  for (const e of glossary) for (const a of e.aliases ?? []) add(a, e);
  return map;
})();

/** Resolve a `[[term]]` link: by id, name or alias, ignoring case and a plural "s". */
export function findGlossaryEntry(term: string): GlossaryEntry | undefined {
  const key = term.trim().toLowerCase();
  return (
    glossaryLookup.get(key) ??
    (key.endsWith('s') ? glossaryLookup.get(key.slice(0, -1)) : undefined) ??
    glossaryLookup.get(key.replace(/\s+/g, '-'))
  );
}

export const conceptById: Record<string, Concept> = Object.fromEntries(concepts.map((c) => [c.id, c]));
export const lessonById: Record<string, Lesson> = Object.fromEntries(lessons.map((l) => [l.id, l]));
export const questionById: Record<string, Question> = Object.fromEntries(questions.map((q) => [q.id, q]));
export const exerciseById: Record<string, Exercise> = Object.fromEntries(exercises.map((e) => [e.id, e]));
export const capstoneById: Record<string, Capstone> = Object.fromEntries(capstones.map((c) => [c.id, c]));
