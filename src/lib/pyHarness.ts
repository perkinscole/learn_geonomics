// The Python side of the exercise checker. It is loaded once into Pyodide and
// then called for every run. Shared by the browser worker and the unit tests.

export interface PyTest {
  /** Python expression to evaluate after the learner's code has run, e.g. `gc_content("GGCC")`. */
  call: string;
  /** Python expression for the expected value, e.g. `1.0` or `{"A": 1}`. */
  expected: string;
  /** Hidden tests report pass or fail without revealing the input. */
  hidden?: boolean;
}

export interface PyTestResult {
  ok: boolean;
  call: string;
  hidden: boolean;
  got?: string;
  expected?: string;
  error?: string;
}

export interface PyRunResult {
  stdout: string;
  /** Error raised while running the learner's code itself, with a trimmed traceback. */
  error: string | null;
  tests: PyTestResult[];
  passed: boolean;
}

export const PY_HARNESS = String.raw`
import contextlib, io, json, math, traceback

def _eq(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return a is b
    if isinstance(a, float) or isinstance(b, float):
        try:
            return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-9)
        except TypeError:
            return False
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_eq(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_eq(a[k], b[k]) for k in a)
    return type(a) == type(b) and a == b

def _trim(tb):
    lines = tb.splitlines()
    for i, line in enumerate(lines):
        if 'solution.py' in line:
            return '\n'.join(['Traceback (most recent call last):'] + lines[i:])
    return lines[-1] if lines else tb

def _short(value, limit=300):
    text = repr(value)
    return text if len(text) <= limit else text[:limit] + '...'

def _run(code, tests_json, function_name):
    ns = {'__name__': '__main__'}
    out = io.StringIO()
    result = {'stdout': '', 'error': None, 'tests': [], 'passed': False}
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, 'solution.py', 'exec'), ns)
    except BaseException:
        result['error'] = _trim(traceback.format_exc())
    if result['error'] is None and function_name and not callable(ns.get(function_name)):
        result['error'] = 'Define a function named ' + function_name + '.'
    if result['error'] is None:
        for t in json.loads(tests_json):
            entry = {'ok': False, 'call': t['call'], 'hidden': bool(t.get('hidden'))}
            try:
                expected = eval(t['expected'], {})
                with contextlib.redirect_stdout(io.StringIO()):
                    got = eval(compile(t['call'], 'test', 'eval'), ns)
                entry['ok'] = _eq(got, expected)
                entry['got'] = _short(got)
                entry['expected'] = _short(expected)
            except BaseException as e:
                entry['error'] = type(e).__name__ + ': ' + str(e)
            result['tests'].append(entry)
        result['passed'] = len(result['tests']) > 0 and all(t['ok'] for t in result['tests'])
    result['stdout'] = out.getvalue()[-4000:]
    return json.dumps(result)
`;
