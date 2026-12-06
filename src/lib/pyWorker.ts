/// <reference lib="webworker" />
// Web Worker that owns the Pyodide runtime. Running Python off the main thread
// keeps the page responsive and lets a runaway loop be stopped by terminating
// the worker.
import { PY_HARNESS, type PyTest } from './pyHarness';

interface RunRequest {
  id: number;
  code: string;
  tests: PyTest[];
  functionName: string;
  baseUrl: string;
}

type Pyodide = { runPython: (code: string) => unknown; globals: { get: (name: string) => (...args: unknown[]) => string } };

let ready: Promise<Pyodide> | null = null;

function load(baseUrl: string): Promise<Pyodide> {
  if (!ready) {
    ready = (async () => {
      const indexURL = new URL('pyodide/', baseUrl).href;
      const mod = await import(/* @vite-ignore */ `${indexURL}pyodide.mjs`);
      const py: Pyodide = await mod.loadPyodide({ indexURL });
      py.runPython(PY_HARNESS);
      return py;
    })();
  }
  return ready;
}

self.onmessage = async (event: MessageEvent<RunRequest>) => {
  const { id, code, tests, functionName, baseUrl } = event.data;
  try {
    const py = await load(baseUrl);
    self.postMessage({ id, type: 'started' });
    const json = py.globals.get('_run')(code, JSON.stringify(tests), functionName);
    self.postMessage({ id, type: 'done', result: JSON.parse(json) });
  } catch (e) {
    self.postMessage({ id, type: 'failed', message: e instanceof Error ? e.message : String(e) });
  }
};
