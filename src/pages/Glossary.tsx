import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { glossary } from '../content';

export default function Glossary() {
  const [query, setQuery] = useState('');
  const { hash } = useLocation();
  const target = hash.replace('#', '');

  useEffect(() => {
    if (target) document.getElementById(`term-${target}`)?.scrollIntoView({ block: 'center' });
  }, [target]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q) ||
        (e.aliases ?? []).some((a) => a.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Glossary</h1>
        <p className="muted mt-1 text-sm">{glossary.length} terms. Dotted-underlined words in lessons link here.</p>
      </div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search terms and definitions"
        aria-label="Search the glossary"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-teal-400"
      />
      {shown.length === 0 ? (
        <p className="muted text-sm">No terms match "{query}".</p>
      ) : (
        <dl className="card divide-y divide-slate-100 p-0 dark:divide-slate-800">
          {shown.map((e) => (
            <div
              key={e.id}
              id={`term-${e.id}`}
              className={`px-5 py-3 ${e.id === target ? 'bg-teal-50 dark:bg-teal-950/50' : ''}`}
            >
              <dt className="font-semibold">
                {e.name}
                {e.aliases && e.aliases.length > 0 && (
                  <span className="muted ml-2 text-sm font-normal">also: {e.aliases.join(', ')}</span>
                )}
              </dt>
              <dd className="mt-0.5 text-[15px] text-slate-700 dark:text-slate-300">{e.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
