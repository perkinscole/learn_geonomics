import type { KeyboardEvent } from 'react';

const INDENT = '    ';

/** A plain monospace editor: Tab indents, Shift+Tab unindents, Enter keeps the indentation. */
export function CodeEditor({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const { selectionStart: start, selectionEnd: end } = el;
    const apply = (next: string, cursor: number) => {
      e.preventDefault();
      onChange(next);
      requestAnimationFrame(() => el.setSelectionRange(cursor, cursor));
    };
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;

    if (e.key === 'Tab' && !e.shiftKey) {
      apply(value.slice(0, start) + INDENT + value.slice(end), start + INDENT.length);
    } else if (e.key === 'Tab' && e.shiftKey) {
      const lead = value.slice(lineStart).match(/^ {1,4}/)?.[0].length ?? 0;
      if (lead > 0) apply(value.slice(0, lineStart) + value.slice(lineStart + lead), Math.max(lineStart, start - lead));
      else e.preventDefault();
    } else if (e.key === 'Enter') {
      const line = value.slice(lineStart, start);
      const indent = (line.match(/^ */)?.[0] ?? '') + (line.trimEnd().endsWith(':') ? INDENT : '');
      apply(value.slice(0, start) + '\n' + indent + value.slice(end), start + 1 + indent.length);
    } else if (e.key === 'Escape') {
      // Let keyboard users leave the editor, since Tab is captured.
      el.blur();
    }
  };

  const rows = Math.min(30, Math.max(8, value.split('\n').length + 1));
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      rows={rows}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      aria-label={label}
      className="block w-full resize-y rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-[13px] leading-relaxed outline-none [tab-size:4] focus:border-teal-600 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-teal-400"
      style={{ whiteSpace: 'pre', overflowWrap: 'normal', overflowX: 'auto' }}
    />
  );
}
