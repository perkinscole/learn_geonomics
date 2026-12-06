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

// ---------- Lesson content ----------

/**
 * Inline text markup understood by the renderer, usable in any `text` field,
 * list item, table cell, question prompt, choice or explanation:
 *   **bold**   *italic*   `code`
 *   [[term]]            link to the glossary entry whose name or alias is "term"
 *   [[shown text|id]]   link to the glossary entry with that id
 *   [text](https://...)  external link, opened in a new tab
 */
export type RichText = string;

export type FigureId = 'volcano' | 'manhattan' | 'survival';

export type Block =
  | { type: 'p'; text: RichText }
  | { type: 'h'; text: string }
  | { type: 'list'; items: RichText[]; ordered?: boolean }
  /** Monospace block for sequences, file excerpts, code or small diagrams. */
  | { type: 'code'; text: string; caption?: string }
  | { type: 'table'; head: string[]; rows: RichText[][] }
  /**
   * Callout. `key` = the point to remember, `caution` = common mistake,
   * `open-question` = science that is debated or unknown.
   */
  | { type: 'note'; kind: 'key' | 'caution' | 'open-question'; text: RichText }
  /** One of the built-in example plots. */
  | { type: 'figure'; figure: FigureId; caption: RichText };

/** A question written inside a lesson. Strand and pool are filled in on load. */
export interface LessonQuestion {
  /** "<lessonId>-c1".."-c5" for checks, "<lessonId>-x1".. for challenge questions. */
  id: string;
  conceptId: string;
  difficulty: Difficulty;
  prompt: RichText;
  choices: Choice[];
  answer: number;
}

export interface Lesson extends LessonMeta {
  /** One sentence shown in lesson lists. */
  summary: string;
  body: Block[];
  /** CS analogy and, always, where it stops being true. */
  analogy?: { text: RichText; breaksDown: RichText };
  workedExample: { title: string; blocks: Block[] };
  /** 3 to 5 check questions, asked after the reading. */
  checks: LessonQuestion[];
  /** Harder questions offered after acing the checks. */
  challenge: LessonQuestion[];
}

export interface GlossaryEntry {
  /** Kebab-case, unique: "linkage-disequilibrium". */
  id: string;
  name: string;
  /** Other spellings that [[...]] links may use, e.g. ["LD"]. */
  aliases?: string[];
  definition: string;
}

// ---------- Coding exercises ----------

export interface ExerciseTest {
  /** Python expression evaluated after the learner's code runs, e.g. `gc_content("GGCC")`. */
  call: string;
  /** Python expression for the expected value. Floats are compared with a small tolerance. */
  expected: string;
  /** Hidden tests show pass or fail only, so the answer cannot be hard-coded. */
  hidden?: boolean;
}

export interface Exercise {
  id: string;
  /** Position in the list; exercises are ordered easiest first. */
  order: number;
  title: string;
  difficulty: Difficulty;
  /** The lesson this exercise practises. */
  lessonId: string;
  /** Concept credited when the exercise is first solved. */
  conceptId: string;
  /** Name of the Python function the learner must define. */
  functionName: string;
  prompt: Block[];
  starterCode: string;
  tests: ExerciseTest[];
  /** Revealed one at a time on request. */
  hints: RichText[];
  /** Reference solution. Checked against the tests by `npm test`. */
  solution: string;
}

// ---------- Capstone projects ----------

/**
 * How a step is checked. Live databases change, so checkpoints either test a
 * stable fact (`choice`, `text`), accept a range (`number`), or ask for the
 * learner's own notes (`reflect`), which are saved but not graded.
 */
export type Checkpoint =
  | { type: 'choice'; prompt: RichText; choices: Choice[]; answer: number }
  | { type: 'text'; prompt: RichText; accept: string[]; explanation: RichText }
  | { type: 'number'; prompt: RichText; min: number; max: number; explanation: RichText }
  | { type: 'reflect'; prompt: RichText; guidance: RichText };

export interface CapstoneStep {
  id: string;
  title: string;
  blocks: Block[];
  checkpoint: Checkpoint;
}

export interface Capstone {
  id: string;
  order: number;
  title: string;
  summary: string;
  /** Rough time for the whole project. */
  minutes: number;
  /** Lessons worth doing first. Recommended, not enforced. */
  lessonIds: string[];
  /** Public resources the project uses. */
  sources: { name: string; url: string }[];
  intro: Block[];
  steps: CapstoneStep[];
  wrapUp: Block[];
}

// ---------- Outside resources ----------

export interface ResourceGroup {
  title: string;
  description: string;
  items: { name: string; url: string; note: string }[];
}
