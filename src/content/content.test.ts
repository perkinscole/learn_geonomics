import { describe, expect, it } from 'vitest';
import {
  conceptById,
  concepts,
  findGlossaryEntry,
  glossary,
  lessons,
  questions,
  strandIds,
  type Block,
  type Lesson,
} from './index';

// Integrity checks for the content files. If you add a lesson and one of these
// fails, the message says which id to fix.

const LINK = /\[\[([^\]]+)\]\]/g;

function blockText(b: Block): string[] {
  switch (b.type) {
    case 'p':
    case 'note':
      return [b.text];
    case 'list':
      return b.items;
    case 'table':
      return b.rows.flat();
    case 'figure':
      return [b.caption];
    default:
      return [];
  }
}

function lessonText(l: Lesson): string[] {
  return [
    ...l.body.flatMap(blockText),
    ...l.workedExample.blocks.flatMap(blockText),
    ...(l.analogy ? [l.analogy.text, l.analogy.breaksDown] : []),
    ...[...l.checks, ...l.challenge].flatMap((q) => [q.prompt, ...q.choices.flatMap((c) => [c.text, c.explanation])]),
  ];
}

describe('concepts', () => {
  it('have unique ids and valid prerequisites', () => {
    expect(new Set(concepts.map((c) => c.id)).size).toBe(concepts.length);
    for (const c of concepts) {
      for (const p of c.prerequisites) expect(conceptById[p], `${c.id} → ${p}`).toBeDefined();
    }
  });
  it('are each taught by exactly one lesson', () => {
    for (const c of concepts) {
      expect(lessons.filter((l) => l.conceptIds.includes(c.id)).map((l) => l.id), c.id).toHaveLength(1);
    }
  });
});

describe('lessons', () => {
  it('have unique ids and consecutive order within each track', () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    for (const track of new Set(lessons.map((l) => l.strand))) {
      const orders = lessons.filter((l) => l.strand === track).map((l) => l.order);
      expect(orders, track).toEqual(orders.map((_, i) => i + 1));
    }
  });
  it('give every strand at least six lessons', () => {
    for (const s of strandIds) expect(lessons.filter((l) => l.strand === s).length, s).toBeGreaterThanOrEqual(6);
  });
  it('each have an explanation, a worked example and 3 to 5 checks on their own concepts', () => {
    for (const l of lessons) {
      expect(l.body.length, l.id).toBeGreaterThan(2);
      expect(l.workedExample.blocks.length, l.id).toBeGreaterThan(0);
      expect(l.checks.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.checks.length, l.id).toBeLessThanOrEqual(5);
      for (const id of l.conceptIds) {
        expect(conceptById[id]?.strand, `${l.id} → ${id}`).toBe(l.strand);
        expect(l.checks.some((q) => q.conceptId === id), `${l.id} has no check on ${id}`).toBe(true);
      }
      for (const q of [...l.checks, ...l.challenge]) {
        expect(l.conceptIds, `${q.id} concept`).toContain(q.conceptId);
        expect(q.id.startsWith(`${l.id}-`), q.id).toBe(true);
      }
      if (l.analogy) expect(l.analogy.breaksDown.length, `${l.id} analogy`).toBeGreaterThan(20);
    }
  });
});

describe('questions', () => {
  it('number at least 150 with unique ids', () => {
    expect(questions.length).toBeGreaterThanOrEqual(150);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  });
  it('are well formed and tagged', () => {
    for (const q of questions) {
      expect(conceptById[q.conceptId]?.strand, `${q.id} concept`).toBe(q.strand);
      expect([1, 2, 3], `${q.id} difficulty`).toContain(q.difficulty);
      expect(q.choices.length, `${q.id} choices`).toBe(4);
      expect(q.answer, `${q.id} answer`).toBeGreaterThanOrEqual(0);
      expect(q.answer, `${q.id} answer`).toBeLessThan(q.choices.length);
      expect(new Set(q.choices.map((c) => c.text)).size, `${q.id} duplicate choices`).toBe(q.choices.length);
      for (const c of q.choices) expect(c.explanation.length, `${q.id} explanation`).toBeGreaterThan(10);
    }
  });
  it('cover every difficulty in every strand', () => {
    for (const s of strandIds) {
      for (const d of [1, 2, 3]) {
        expect(questions.some((q) => q.strand === s && q.difficulty === d), `${s} difficulty ${d}`).toBe(true);
      }
    }
  });
});

describe('glossary', () => {
  it('has unique ids', () => {
    expect(new Set(glossary.map((e) => e.id)).size).toBe(glossary.length);
  });
  it('defines every term linked from a lesson', () => {
    const missing: string[] = [];
    for (const l of lessons) {
      for (const text of lessonText(l)) {
        for (const m of text.matchAll(LINK)) {
          const [label, id] = m[1].split('|');
          if (!findGlossaryEntry(id ?? label)) missing.push(`${l.id}: [[${m[1]}]]`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

import { capstones, lessonById, placementQuestions, resources } from './index';

describe('capstones and resources', () => {
  it('has three ordered capstones with unique step ids and valid lesson links', () => {
    expect(capstones.length).toBeGreaterThanOrEqual(3);
    expect(capstones.map((c) => c.order)).toEqual(capstones.map((_, i) => i + 1));
    for (const c of capstones) {
      expect(c.steps.length, c.id).toBeGreaterThanOrEqual(4);
      expect(new Set(c.steps.map((s) => s.id)).size, c.id).toBe(c.steps.length);
      for (const id of c.lessonIds) expect(lessonById[id], `${c.id} → ${id}`).toBeDefined();
      for (const s of c.sources) expect(s.url, c.id).toMatch(/^https:\/\//);
    }
  });
  it('has well-formed checkpoints', () => {
    for (const c of capstones) {
      for (const s of c.steps) {
        const cp = s.checkpoint;
        const where = `${c.id}/${s.id}`;
        if (cp.type === 'choice') {
          expect(cp.choices.length, where).toBe(4);
          expect(cp.answer, where).toBeLessThan(cp.choices.length);
          expect(cp.choices[cp.answer].explanation.startsWith('Correct'), where).toBe(true);
        } else if (cp.type === 'text') {
          expect(cp.accept.length, where).toBeGreaterThan(0);
        } else if (cp.type === 'number') {
          expect(cp.min, where).toBeLessThanOrEqual(cp.max);
        }
      }
    }
  });
  it('lists resources with https links', () => {
    expect(resources.flatMap((g) => g.items).length).toBeGreaterThanOrEqual(10);
    for (const g of resources) for (const i of g.items) expect(i.url, i.name).toMatch(/^https:\/\//);
  });
});

describe('placement answer choices', () => {
  // With four choices the correct one should be the longest about a quarter of the time.
  // Much more than that lets a learner pick answers from their wording alone.
  it('does not give the answer away by length', () => {
    const longest = placementQuestions.filter((q) => {
      const lens = q.choices.map((c) => c.text.length);
      return lens[q.answer] === Math.max(...lens);
    }).length;
    expect(longest / placementQuestions.length).toBeLessThan(0.4);
  });
});
