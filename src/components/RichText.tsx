import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { findGlossaryEntry } from '../content';

/** A glossary term inside running text. Click or tap to see the definition. */
function Term({ label, lookup }: { label: string; lookup: string }) {
  const entry = findGlossaryEntry(lookup);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  if (!entry) return <>{label}</>;
  return (
    <span ref={ref} className="relative inline">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="cursor-help underline decoration-teal-600/60 decoration-dotted underline-offset-4 hover:decoration-solid dark:decoration-teal-400/70"
      >
        {label}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute left-0 top-full z-20 mt-1 block w-72 max-w-[80vw] rounded-lg border border-slate-200 bg-white p-3 text-left text-sm font-normal not-italic leading-snug text-slate-800 shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <span className="block font-semibold">{entry.name}</span>
          <span className="mt-1 block">{entry.definition}</span>
          <Link to={`/glossary#${entry.id}`} className="mt-2 block text-teal-700 hover:underline dark:text-teal-300">
            Open in glossary
          </Link>
        </span>
      )}
    </span>
  );
}

const TOKEN = /(\[\[[^\]]+\]\]|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g;

/** Renders the inline markup described on the RichText type in content/types.ts. */
export function RichText({ text }: { text: string }): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      const [label, id] = part.slice(2, -2).split('|');
      return <Term key={i} label={label} lookup={id ?? label} />;
    }
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noreferrer noopener"
          className="text-teal-700 underline underline-offset-2 dark:text-teal-300"
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-semibold">
          <RichText text={part.slice(2, -2)} />
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={i} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-slate-800">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i}>
          <RichText text={part.slice(1, -1)} />
        </em>
      );
    }
    return part;
  });
}
