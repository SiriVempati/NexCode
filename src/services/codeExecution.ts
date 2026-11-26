import alasql from 'alasql';
import { SQL_SETUP } from './sqlProblems';

export interface ExecutionResult {
  output: string; isError: boolean;
  status: 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Time Limit Exceeded';
  runtime: number; memory: string; passedTests: number; totalTests: number;
  testDetails: { input: string; expected: string; actual: string; passed: boolean; isHidden?: boolean }[];
}
type TC = { input: string; expectedOutput: string; isHidden?: boolean };
const norm = (s: string) => (s ?? '').replace(/\s+/g, '').replace(/"/g, '').toLowerCase();

/** JavaScript runs for real in the browser. Python runs for real through the local Express
 *  server (needs python3 installed). Java/C++/C/Go need the compiler-backed /api/run endpoint. */
export class CodeExecutionService {
  static async runTests(p: { code: string; language: string; testCases: TC[]; customInput?: string }): Promise<ExecutionResult> {
    const t0 = performance.now();
    const cases: TC[] = p.customInput ? [{ input: p.customInput, expectedOutput: '' }] : p.testCases;
    const details: ExecutionResult['testDetails'] = [];
    let passed = 0, err = '';
    try {
      if (p.language === 'sql') {
        const r = this.runSql(p.code, cases[0]?.expectedOutput ?? '', !!p.customInput);
        details.push(r); if (r.passed) passed++;
      } else {
        for (const tc of cases) {
          const actual = p.language === 'javascript' ? this.runJs(p.code, tc.input) : await this.runRemote(p.language, p.code, tc.input);
          const ok = p.customInput ? true : norm(actual) === norm(tc.expectedOutput);
          if (ok) passed++;
          details.push({ input: tc.input, expected: tc.expectedOutput, actual, passed: ok, isHidden: tc.isHidden });
        }
      }
    } catch (e: any) { err = e.message || String(e); }
    const total = p.language === 'sql' ? 1 : cases.length;
    const status: ExecutionResult['status'] = err ? 'Runtime Error' : passed === total || p.customInput ? 'Accepted' : 'Wrong Answer';
    return { output: err || details[0]?.actual || '', isError: !!err, status, runtime: Math.round(performance.now() - t0),
      memory: '—', passedTests: passed, totalTests: total, testDetails: details };
  }

  private static runJs(code: string, input: string): string {
    const args = JSON.parse(`[${input}]`);
    const name = (code.match(/function\s+([A-Za-z0-9_$]+)/) || code.match(/(?:const|let|var)\s+([A-Za-z0-9_$]+)\s*=/))?.[1];
    if (!name) throw new Error('Define a function to be tested.');
    const out = new Function('args', `${code}\nreturn ${name}(...args);`)(args);
    return out === undefined ? 'undefined' : JSON.stringify(out);
  }

  private static async runRemote(language: string, code: string, input: string): Promise<string> {
    let res: Response;
    try {
      res = await fetch('/api/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language, code, input }) });
    } catch { throw new Error(`${language} needs the backend runner. Start it with "npm run server" and install the ${language} toolchain.`); }
    const j = await res.json();
    if (!res.ok) throw new Error(j.error || 'Runner error');
    return j.output;
  }

  private static runSql(code: string, expectedJson: string, custom: boolean) {
    const db = new (alasql as any).Database();
    db.exec(SQL_SETUP);
    const rows = db.exec(code.replace(/^\s*--.*$/gm, '').trim());
    const actual = JSON.stringify(rows);
    if (custom) return { input: code, expected: '', actual, passed: true };
    const exp = JSON.parse(expectedJson) as { ordered: boolean; rows: any[] };
    const key = (r: any) => JSON.stringify(Object.values(r));
    const a = rows.map(key), e = exp.rows.map(key);
    const ok = exp.ordered ? a.join('|') === e.join('|') : [...a].sort().join('|') === [...e].sort().join('|');
    return { input: 'sample tables', expected: JSON.stringify(exp.rows), actual, passed: ok };
  }
}
