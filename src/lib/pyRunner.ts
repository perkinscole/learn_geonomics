import type { PyRunResult, PyTest } from './pyHarness';

/** Wall-clock limit for one run once Python has started. */
export const RUN_TIMEOUT_MS = 8000;

export type RunStatus = 'loading' | 'running';

let worker: Worker | null = null;
let nextId = 1;

function getWorker(): Worker {
  if (!worker) worker = new Worker(new URL('./pyWorker.ts', import.meta.url), { type: 'module' });
  return worker;
}

/** Start downloading and initializing Python in the background. */
export function warmUp(): void {
  getWorker();
}

/**
 * Run the learner's code and its tests in the Python worker. If the code runs
 * past the time limit (an infinite loop, usually) the worker is discarded and
 * a fresh one is created on the next run.
 */
export function runPython(
  code: string,
  tests: PyTest[],
  functionName: string,
  onStatus: (status: RunStatus) => void = () => {},
): Promise<PyRunResult> {
  const w = getWorker();
  const id = nextId++;
  onStatus('loading');
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cleanup = () => {
      clearTimeout(timer);
      w.removeEventListener('message', onMessage);
      w.removeEventListener('error', onError);
    };
    const onError = (e: ErrorEvent) => {
      cleanup();
      w.terminate();
      if (worker === w) worker = null;
      reject(new Error(e.message || 'The Python runtime failed to load.'));
    };
    const onMessage = (e: MessageEvent) => {
      if (e.data.id !== id) return;
      if (e.data.type === 'started') {
        onStatus('running');
        timer = setTimeout(() => {
          cleanup();
          w.terminate();
          if (worker === w) worker = null;
          resolve({
            stdout: '',
            error: `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds. Check for a loop that never ends.`,
            tests: [],
            passed: false,
          });
        }, RUN_TIMEOUT_MS);
      } else if (e.data.type === 'done') {
        cleanup();
        resolve(e.data.result as PyRunResult);
      } else if (e.data.type === 'failed') {
        cleanup();
        reject(new Error(e.data.message));
      }
    };
    w.addEventListener('message', onMessage);
    w.addEventListener('error', onError);
    w.postMessage({ id, code, tests, functionName, baseUrl: document.baseURI });
  });
}
