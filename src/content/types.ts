// Content schema. Everything under src/content/ is plain data that conforms to
// these types; UI components never hard-code course material.

export type StrandId = 'cell' | 'genetics' | 'biochem' | 'stats' | 'methods' | 'compbio';
/** The six placement strands plus the research-skills track. */
export type TrackId = StrandId | 'research';

/** 1 = easy, 2 = medium, 3 = hard. */
export type Difficulty = 1 | 2 | 3;
export type Level = 'novice' | 'developing' | 'proficient';

export interface Strand {
  id: StrandId;
  name: string;
  short: string;
  description: string;
}

export interface Concept {
  /** Globally unique, prefixed by strand: "cell.transcription". */
  id: string;
  strand: TrackId;
  name: string;
  summary: string;
  /** Concept ids that should be understood first. Drives remediation offers. */
  prerequisites: string[];
}

export type QuestionPool = 'placement' | 'check' | 'challenge' | 'review';

export interface Choice {
  text: string;
  /** Shown after answering: why this choice is right or wrong. */
  explanation: string;
}

export interface Question {
  id: string;
  strand: TrackId;
  conceptId: string;
  difficulty: Difficulty;
  pool: QuestionPool;
  prompt: string;
  choices: Choice[];
  /** Index into `choices` of the correct answer. Choices are shuffled on display. */
  answer: number;
}

/** Lesson metadata. Used to build the learning path. */
export interface LessonMeta {
  id: string;
  strand: TrackId;
  /** Position within the strand, starting at 1. */
  order: number;
  /** A learner placed at this level starts the strand at the first lesson with this tier. */
  tier: Level;
  title: string;
  minutes: number;
  conceptIds: string[];
}
