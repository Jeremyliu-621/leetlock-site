// Real problems pulled from the LeetMeow bank (github.com/Jeremyliu-621/leet, MIT).
// Starter code is reduced to a solvable stub so the hero gate is actually playable.

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  args: readonly unknown[];
  expected: unknown;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: readonly string[];
  description: string;
  constraints: readonly string[];
  examples: readonly Example[];
  functionName: string;
  starter: string;
  visibleTests: readonly TestCase[];
  hiddenTests: readonly TestCase[];
}

export const PROBLEMS: Problem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'easy',
    tags: ['arrays', 'hash-map'],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the **indices** of the two numbers that add up to \`target\`.

You may assume each input has **exactly one solution**, and you may not use the same element twice. Return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.',
    ],
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] = 2 + 7 = 9.' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    functionName: 'twoSum',
    starter: `function twoSum(nums, target) {
  // return the indices of the two numbers that add to target

}`,
    visibleTests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
    hiddenTests: [
      { args: [[1, 5, 3, 2], 4], expected: [0, 2] },
      { args: [[0, 4, 3, 0], 0], expected: [0, 3] },
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4] },
      { args: [[1, 2, 3, 4, 5], 9], expected: [3, 4] },
      { args: [[2, 5, 5, 11], 10], expected: [1, 2] },
    ],
  },
  {
    id: 'fizz-buzz',
    title: 'Fizz Buzz',
    difficulty: 'easy',
    tags: ['math'],
    description: `Given an integer \`n\`, return a string array \`answer\` (**1-indexed**) where:

- \`answer[i] == "FizzBuzz"\` if \`i\` is divisible by 3 and 5.
- \`answer[i] == "Fizz"\` if \`i\` is divisible by 3.
- \`answer[i] == "Buzz"\` if \`i\` is divisible by 5.
- \`answer[i] == i\` (as a string) otherwise.`,
    constraints: ['1 <= n <= 10^4'],
    examples: [
      { input: 'n = 3', output: '["1","2","Fizz"]' },
      { input: 'n = 5', output: '["1","2","Fizz","4","Buzz"]' },
    ],
    functionName: 'fizzBuzz',
    starter: `function fizzBuzz(n) {
  // return the FizzBuzz array from 1 to n

}`,
    visibleTests: [
      { args: [3], expected: ['1', '2', 'Fizz'] },
      { args: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
    ],
    hiddenTests: [
      { args: [1], expected: ['1'] },
      { args: [6], expected: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz'] },
      { args: [15], expected: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz'] },
    ],
  },
  {
    id: 'palindrome-number',
    title: 'Palindrome Number',
    difficulty: 'easy',
    tags: ['math'],
    description: `Given an integer \`x\`, return \`true\` if \`x\` is a **palindrome**, and \`false\` otherwise. A palindrome reads the same forwards and backwards.`,
    constraints: ['-2^31 <= x <= 2^31 - 1'],
    examples: [
      { input: 'x = 121', output: 'true', explanation: '121 reads the same both ways.' },
      { input: 'x = -121', output: 'false', explanation: 'Reads 121- backwards.' },
      { input: 'x = 10', output: 'false' },
    ],
    functionName: 'isPalindrome',
    starter: `function isPalindrome(x) {
  // return true if x reads the same forwards and backwards

}`,
    visibleTests: [
      { args: [121], expected: true },
      { args: [-121], expected: false },
      { args: [10], expected: false },
    ],
    hiddenTests: [
      { args: [0], expected: true },
      { args: [11], expected: true },
      { args: [1221], expected: true },
      { args: [12321], expected: true },
      { args: [12345], expected: false },
    ],
  },
];

// ── Test runner ──────────────────────────────────────────────────────────────

export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  if (a && b && typeof a === 'object') {
    const ka = Object.keys(a as object);
    const kb = Object.keys(b as object);
    if (ka.length !== kb.length) return false;
    return ka.every((k) =>
      deepEqual(
        (a as Record<string, unknown>)[k],
        (b as Record<string, unknown>)[k],
      ),
    );
  }
  return false;
}

export interface TestResult {
  args: readonly unknown[];
  expected: unknown;
  got: unknown;
  pass: boolean;
  error?: string;
}

export interface RunOutcome {
  ok: boolean;
  compileError?: string;
  results: TestResult[];
}

export function runProblem(
  code: string,
  functionName: string,
  tests: readonly TestCase[],
): RunOutcome {
  let fn: ((...a: unknown[]) => unknown) | null = null;
  try {
    // The visitor's own code, in their own browser — safe for a demo.
    // eslint-disable-next-line @typescript-eslint/no-implied-eval, no-new-func
    fn = new Function(
      `${code}\n; return typeof ${functionName} === "function" ? ${functionName} : null;`,
    )() as ((...a: unknown[]) => unknown) | null;
  } catch (e) {
    return {
      ok: false,
      compileError: e instanceof Error ? e.message : String(e),
      results: [],
    };
  }
  if (!fn) {
    return {
      ok: false,
      compileError: `Define a function called ${functionName}().`,
      results: [],
    };
  }
  const results: TestResult[] = tests.map((t) => {
    try {
      const got = fn!(...(t.args as unknown[]));
      return { args: t.args, expected: t.expected, got, pass: deepEqual(got, t.expected) };
    } catch (e) {
      return {
        args: t.args,
        expected: t.expected,
        got: undefined,
        pass: false,
        error: e instanceof Error ? e.message : String(e),
      };
    }
  });
  return { ok: results.length > 0 && results.every((r) => r.pass), results };
}

export function fmt(v: unknown): string {
  if (typeof v === 'string') return JSON.stringify(v);
  return JSON.stringify(v) ?? String(v);
}

// ── Sandboxed runner ─────────────────────────────────────────────────────────
// Visitor code runs in a throwaway Worker so an accidental `while (true) {}`
// can be terminated instead of freezing the page. Self-contained source —
// duplicates the runner because the worker can't import module scope.

const WORKER_SRC = `
self.onmessage = function (e) {
  var code = e.data.code, functionName = e.data.functionName, tests = e.data.tests;
  function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
      return true;
    }
    if (a && b && typeof a === 'object') {
      var ka = Object.keys(a), kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      return ka.every(function (k) { return deepEqual(a[k], b[k]); });
    }
    return false;
  }
  var fn = null;
  try {
    fn = new Function(code + '\\n; return typeof ' + functionName + ' === "function" ? ' + functionName + ' : null;')();
  } catch (err) {
    self.postMessage({ ok: false, compileError: (err && err.message) || String(err), results: [] });
    return;
  }
  if (!fn) {
    self.postMessage({ ok: false, compileError: 'Define a function called ' + functionName + '().', results: [] });
    return;
  }
  var results = tests.map(function (t) {
    try {
      var got = fn.apply(null, t.args);
      return { args: t.args, expected: t.expected, got: got, pass: deepEqual(got, t.expected) };
    } catch (err) {
      return { args: t.args, expected: t.expected, got: undefined, pass: false, error: (err && err.message) || String(err) };
    }
  });
  var ok = results.length > 0 && results.every(function (r) { return r.pass; });
  self.postMessage({ ok: ok, results: results });
};
`;

export const RUN_TIMEOUT_MS = 2500;

export function runProblemSafe(
  code: string,
  functionName: string,
  tests: readonly TestCase[],
  timeoutMs: number = RUN_TIMEOUT_MS,
): Promise<RunOutcome> {
  if (typeof Worker === 'undefined') {
    return Promise.resolve(runProblem(code, functionName, tests));
  }
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'application/javascript' }));
    let worker: Worker;
    try {
      worker = new Worker(url);
    } catch {
      URL.revokeObjectURL(url);
      resolve(runProblem(code, functionName, tests));
      return;
    }
    let settled = false;
    const finish = (outcome: RunOutcome) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(outcome);
    };
    const timer = setTimeout(
      () =>
        finish({
          ok: false,
          compileError: `Execution timed out after ${timeoutMs / 1000}s — check for an infinite loop.`,
          results: [],
        }),
      timeoutMs,
    );
    worker.onmessage = (e: MessageEvent<RunOutcome>) => finish(e.data);
    // Worker-level failures (e.g. non-cloneable return values) fall back to
    // the in-page runner rather than erroring out.
    worker.onerror = () => finish(runProblem(code, functionName, tests));
    worker.postMessage({ code, functionName, tests });
  });
}
