import type { Block } from '../content';
import { Figure } from './Figures';
import { RichText } from './RichText';

const noteStyle = {
  key: { label: 'Key point', cls: 'border-teal-600 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/50' },
  caution: { label: 'Common mistake', cls: 'border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-950/40' },
  'open-question': {
    label: 'Not settled science',
    cls: 'border-violet-500 bg-violet-50 dark:border-violet-400 dark:bg-violet-950/40',
  },
} as const;

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 text-[15.5px] leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <RichText text={b.text} />
              </p>
            );
          case 'h':
            return (
              <h3 key={i} className="pt-2 text-lg font-semibold leading-snug">
                {b.text}
              </h3>
            );
          case 'list': {
            const Tag = b.ordered ? 'ol' : 'ul';
            return (
              <Tag key={i} className={`space-y-1.5 pl-6 ${b.ordered ? 'list-decimal' : 'list-disc'}`}>
                {b.items.map((item, j) => (
                  <li key={j}>
                    <RichText text={item} />
                  </li>
                ))}
              </Tag>
            );
          }
          case 'code':
            return (
              <figure key={i}>
                <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 font-mono text-[13px] leading-relaxed dark:bg-slate-800/70">
                  {b.text}
                </pre>
                {b.caption && <figcaption className="muted mt-1.5 text-sm">{b.caption}</figcaption>}
              </figure>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} className="border-b-2 border-slate-300 px-2 py-1.5 font-semibold dark:border-slate-700">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="border-b border-slate-200 px-2 py-1.5 align-top dark:border-slate-800">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'note': {
            const style = noteStyle[b.kind];
            return (
              <aside key={i} className={`rounded-r-lg border-l-4 px-4 py-3 ${style.cls}`}>
                <div className="text-xs font-semibold uppercase tracking-wide opacity-80">{style.label}</div>
                <div className="mt-1">
                  <RichText text={b.text} />
                </div>
              </aside>
            );
          }
          case 'figure':
            return (
              <figure key={i}>
                <Figure id={b.figure} />
                <figcaption className="muted mt-2 text-sm">
                  <RichText text={b.caption} />
                </figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}
