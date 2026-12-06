# Bench to Code

A personal adaptive course on the foundations of biomedical research for programmers, aimed at computational work on neurodegeneration and diabetes.

```bash
npm install
npm run dev     # local app
npm test        # unit tests for the adaptive logic
npm run build   # typecheck and production build
```

## Status

Stage 1 of 5 is built: placement quiz, results and learning path. Lessons, the review queue, coding exercises and capstones follow.

## Layout

- `src/content/` holds all course material as typed data (`types.ts` defines the schema).
- `src/lib/` holds the adaptive logic as pure functions with tests, plus the storage module.
- `src/state/` and `src/pages/` hold the React app.

A full guide to the content file format will be added with the lessons.
