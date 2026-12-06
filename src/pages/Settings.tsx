import { useRef, useState } from 'react';
import { exportState, parseState } from '../lib/storage';
import { useStore } from '../state/store';

export default function Settings() {
  const { state, dispatch } = useStore();
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  const download = () => {
    const blob = new Blob([exportState(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bench-to-code-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const imported = parseState(await file.text());
      if (!window.confirm('Replace your current progress with the contents of this file?')) return;
      dispatch({ type: 'state/replace', state: imported });
      setMessage({ kind: 'ok', text: 'Progress imported.' });
    } catch (e) {
      setMessage({ kind: 'error', text: e instanceof Error ? e.message : 'Could not read this file.' });
    } finally {
      if (fileInput.current) fileInput.current.value = '';
    }
  };

  const reset = () => {
    if (!window.confirm('Erase all progress on this device? This cannot be undone. Export first if you want a backup.')) return;
    dispatch({ type: 'state/reset' });
    setMessage({ kind: 'ok', text: 'Progress erased.' });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>

      <section className="card">
        <h2 className="font-semibold">Progress backup</h2>
        <p className="muted mt-1 text-sm">
          Progress is stored only in this browser. Export it to a JSON file to back it up or move it to another device.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={download}>
            Export progress
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => fileInput.current?.click()}>
            Import progress
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
        </div>
        {message && (
          <p
            role="status"
            className={`mt-3 text-sm ${message.kind === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}
          >
            {message.text}
          </p>
        )}
      </section>

      <section className="card">
        <h2 className="font-semibold">Erase progress</h2>
        <p className="muted mt-1 text-sm">Removes placement results and mastery data from this browser.</p>
        <button type="button" className="btn btn-secondary mt-4 text-rose-700 dark:text-rose-400" onClick={reset}>
          Erase all progress
        </button>
      </section>
    </div>
  );
}
