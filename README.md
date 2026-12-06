# Bench to Code

A personal adaptive course on the foundations of biomedical research for programmers, aimed at computational work on neurodegeneration (FTD) and diabetes.

```bash
npm install
npm run dev     # local app
npm test        # unit tests for the adaptive logic and content integrity
npm run build   # typecheck and production build
```

Live at https://perkinscole.github.io/learn_geonomics/ (deployed by `.github/workflows/pages.yml` on every push to `main`; needs Settings, Pages, Source set to "GitHub Actions").

## What's in it

- **Placement quiz:** 24 adaptive questions across six strands, with a level per strand and a learning path that skips what you know.
- **Lessons:** 41 short lessons (six per strand plus a research skills track), each with an explanation, a CS analogy and where it breaks down, a worked example, check questions and a harder challenge set. 294 questions in total.
- **Mastery and review:** mastery is tracked per concept and updated on every answer. Missed and shaky concepts return in a daily spaced-repetition queue.
- **Coding exercises:** nine Python problems that run in the browser (Pyodide) and are checked automatically.
- **Capstone projects:** three guided projects on public data (GWAS Catalog, ClinVar and gnomAD, GEO), with a checkpoint after each step.
- **Also:** dashboard, glossary linked from lesson text, a "where to go next" page, light and dark mode, export and import of progress.

## Layout

| Path | Contents |
|---|---|
| `src/content/` | All course material as typed data. No UI code. |
| `src/lib/` | Adaptive logic as pure functions with tests, plus the storage module. |
| `src/state/` | The app store (a reducer persisted through `lib/storage.ts`). |
| `src/pages/`, `src/components/` | React UI. |

Progress is saved in `localStorage` through `src/lib/storage.ts`. To use a different store, pass another `StorageBackend` to `loadState` and `saveState`. Settings has export and import of progress as JSON.

## Content file format

The schema is in `src/content/types.ts`. `src/content/index.ts` is the only place that gathers the files.

| File | What it holds |
|---|---|
| `strands.ts` | The six strands and the wording for each placement level. |
| `concepts.ts` | Concepts: id, name, one-line summary, prerequisite concept ids. Mastery is tracked per concept. |
| `lessons/<track>.ts` | Full lessons for one track, including their questions. |
| `glossary/<track>.ts` | Glossary entries. All files are merged; on a duplicate id the first file listed in `index.ts` wins. |
| `questions/placement.ts` | The placement pool. |
| `exercises.ts` | Coding exercises: prompt, starter code, tests, hints and a reference solution. |
| `capstones.ts` | Capstone projects: intro, steps with checkpoints, wrap-up. |
| `resources.ts` | Outside resources for the "where to go next" page. |

### A lesson

```ts
{
  id: 'cell-7',                 // "<track>-<order>"
  strand: 'cell',
  order: 7,                     // consecutive within the track
  tier: 'proficient',           // placement level that starts here
  title: 'Epigenetics',
  minutes: 8,
  conceptIds: ['cell.dna-methylation', 'cell.histone-marks'],
  summary: 'One sentence for lesson lists.',
  body: [ /* Block[] */ ],
  analogy: { text: '...', breaksDown: '...' },   // optional
  workedExample: { title: '...', blocks: [ /* Block[] */ ] },
  checks: [ /* 3 to 5 LessonQuestion */ ],
  challenge: [ /* harder LessonQuestion, offered after acing the checks */ ],
}
```

Blocks are `p`, `h`, `list`, `code`, `table`, `note` (kind `key`, `caution` or `open-question`) and `figure` (one of the built-in plots).

Inline markup works in any text field: `**bold**`, `*italic*`, `` `code` ``, `[[term]]` (a glossary link matched on an entry's name or alias) and `[[shown text|entry-id]]`.

### A question

```ts
{
  id: 'cell-7-c1',              // "-c1".. for checks, "-x1".. for challenge
  conceptId: 'cell.dna-methylation',   // must be one of the lesson's concepts
  difficulty: 2,                // 1 easy, 2 medium, 3 hard
  prompt: '...',
  choices: [                    // exactly four; shuffled when shown
    { text: '...', explanation: 'Why this is right or wrong.' },
  ],
  answer: 0,                    // index of the correct choice
}
```

### Adding a lesson

1. Add its concepts to `concepts.ts` (each concept belongs to exactly one lesson).
2. Append the lesson to the track's file in `lessons/`.
3. Add any new `[[linked]]` terms to a file in `glossary/`.
4. Run `npm test`. `src/content/content.test.ts` checks ids, concept references, question shape and that every glossary link resolves, and names the id to fix.

To add a whole track file, also import it in `src/content/index.ts`.

### Adding a coding exercise

Append an `Exercise` to `src/content/exercises.ts`:

```ts
{
  id: 'hamming-distance',
  order: 10,                         // exercises are listed easiest first
  title: 'Hamming distance',
  difficulty: 2,
  lessonId: 'compbio-3',             // the lesson it practises
  conceptId: 'cb.alignment',         // credited when first solved; must belong to that lesson
  functionName: 'hamming',           // the function the learner defines
  prompt: [ /* Block[] */ ],
  starterCode: 'def hamming(a, b):\n    pass\n',
  tests: [
    { call: 'hamming("ACGT", "ACGA")', expected: '1' },
    { call: 'hamming("", "")', expected: '0', hidden: true },   // hidden: pass/fail only
  ],
  hints: ['...'],
  solution: 'def hamming(a, b):\n    return sum(x != y for x, y in zip(a, b))\n',
}
```

`call` and `expected` are Python expressions. Floats are compared with a small tolerance, and a list is accepted where a tuple is expected. `npm test` runs every `solution` against its tests in real Python and checks that the starter code does not already pass.

Python runs in the browser through Pyodide, inside a Web Worker. The runtime is served from the installed `pyodide` npm package (see `vite.config.ts`), so exercises work offline and nothing is loaded from a CDN. A run that exceeds 8 seconds is stopped.

### Adding a capstone step or project

A capstone in `src/content/capstones.ts` is an intro, a list of steps and a wrap-up, all made of the same blocks as lessons. Text can include external links as `[text](https://...)`. Each step ends in one checkpoint:

| Type | Checked how |
|---|---|
| `choice` | Four choices with explanations, one correct. |
| `text` | Typed answer compared with `accept`, ignoring case, spaces and punctuation. |
| `number` | Any number from `min` to `max`. Use a range for values that drift as databases update. |
| `reflect` | Free-text notes, saved but not graded; `guidance` is shown afterwards for comparison. |

Public databases change, so write steps that say what to look for, and keep auto-checked answers to stable facts.

## Adaptive logic

| Module | Rule |
|---|---|
| `lib/placement.ts` | Four questions per strand, starting at medium; up one difficulty after a correct answer, down one otherwise. Proficient needs two hard questions right, developing needs two at medium or above. |
| `lib/mastery.ts` | Per concept: `score += rate × (outcome − score)`. Hard questions answered correctly raise it more; easy questions missed lower it more. |
| `lib/path.ts` | A lesson is skipped if its tier is below the placement level or all its concepts are at 80% or more. Research skills lesson *n* opens after 2 × (*n* − 1) strand lessons. |
| `lib/lessons.ts` | Two misses in a row on a concept trigger an offer of the lesson teaching its prerequisite. A lesson counts as complete with at least half its checks right; all right unlocks the challenge and skip-ahead. |

| `lib/review.ts` | Spaced repetition per concept. A miss schedules the concept for tomorrow and lowers its ease; a correct answer when due grows the interval (1, 3, 7, 17, 42 days and on). A correct answer before the due date leaves the schedule alone. Concepts under 60% at the end of a lesson are enrolled. The daily queue is capped at 20, most overdue first. The streak counts consecutive days with at least one answered question. |

## Content accuracy

Lesson content is written to stay within textbook science and marks unsettled questions with "Not settled science" notes. It has not been reviewed by a domain expert, and identifiers, coordinates and figures were not checked against live databases. The capstone instructions were written without access to the databases they use, so page layouts, filter names and a few expected answers may not match what you see. Treat it all as a study aid and verify anything you rely on.
