import { CodingProblem } from '../types';
import { PROBLEM_SPECS, ProblemSpec } from './problemData';
import { SQL_SPECS } from './sqlProblems';

export const SUPPORTED_LANGUAGES = [
  { id: 'python', label: 'Python 3', icon: '🐍' },
  { id: 'java', label: 'Java 21', icon: '☕' },
  { id: 'cpp', label: 'C++ 20', icon: '⚙️' },
  { id: 'javascript', label: 'JavaScript (Node 20)', icon: '⚡' },
  { id: 'c', label: 'C (ISO C17)', icon: '🇨' },
  { id: 'go', label: 'Go (Golang)', icon: '🐹' },
  { id: 'sql', label: 'SQL', icon: '🗄️' },
] as const;

export const XP_BY_DIFFICULTY: Record<string, number> = { Easy: 40, Medium: 75, Hard: 150 };

export const PLATFORMS = ['All', 'LeetCode', 'CodeChef', 'HackerRank', 'Code Mantra'] as const;

type T = string;
const snake = (s: string) => s.replace(/([A-Z])/g, '_$1').toLowerCase();
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const MAP: Record<string, Record<T, string>> = {
  java: { int: 'int', long: 'long', bool: 'boolean', string: 'String', 'int[]': 'int[]', 'int[][]': 'int[][]', 'string[]': 'String[]' },
  cpp: { int: 'int', long: 'long long', bool: 'bool', string: 'string', 'int[]': 'vector<int>&', 'int[][]': 'vector<vector<int>>&', 'string[]': 'vector<string>&' },
  go: { int: 'int', long: 'int64', bool: 'bool', string: 'string', 'int[]': '[]int', 'int[][]': '[][]int', 'string[]': '[]string' },
  c: { int: 'int', long: 'long long', bool: 'bool', string: 'const char*', 'int[]': 'int* nums, int numsSize', 'int[][]': 'int** grid, int rows, int* colSizes', 'string[]': 'char** strs, int strsSize' },
  py: { int: 'int', long: 'int', bool: 'bool', string: 'str', 'int[]': 'List[int]', 'int[][]': 'List[List[int]]', 'string[]': 'List[str]' },
};
const retCpp = (r: T) => (r.endsWith('[]') ? (r === 'int[]' ? 'vector<int>' : r === 'int[][]' ? 'vector<vector<int>>' : 'vector<string>') : MAP.cpp[r]);

function starter(p: ProblemSpec): CodingProblem['starterCode'] {
  const ps = p.params, f = p.fn;
  const py = `from typing import List\n\nclass Solution:\n    def ${snake(f)}(self, ${ps.map(([n, t]) => `${n}: ${MAP.py[t]}`).join(', ')}) -> ${p.ret === 'string[]' ? 'List[str]' : MAP.py[p.ret] ?? 'int'}:\n        # ${p.platform} ${p.platformId}\n        pass\n`;
  const js = `/**\n${ps.map(([n, t]) => ` * @param {${t}} ${n}`).join('\n')}\n * @return {${p.ret}}\n */\nfunction ${f}(${ps.map(([n]) => n).join(', ')}) {\n  // ${p.platform} ${p.platformId}\n  \n}\n`;
  const jv = `import java.util.*;\n\nclass Solution {\n    public ${MAP.java[p.ret]} ${f}(${ps.map(([n, t]) => `${MAP.java[t]} ${n}`).join(', ')}) {\n        // ${p.platform} ${p.platformId}\n        \n    }\n}\n`;
  const cpp = `#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ${retCpp(p.ret)} ${f}(${ps.map(([n, t]) => `${MAP.cpp[t].replace('&', '&')} ${n}`).join(', ')}) {\n        // ${p.platform} ${p.platformId}\n        \n    }\n};\n`;
  const cRet = p.ret.endsWith('[]') ? 'int*' : p.ret === 'string' ? 'char*' : MAP.c[p.ret];
  const c = `#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n#include <string.h>\n\n${cRet} ${f}(${ps.map(([n, t]) => t === 'int[]' ? 'int* ' + n + ', int ' + n + 'Size' : t === 'int[][]' ? 'int** ' + n + ', int ' + n + 'Size, int* ' + n + 'ColSize' : t === 'string[]' ? 'char** ' + n + ', int ' + n + 'Size' : `${MAP.c[t]} ${n}`).join(', ')}${p.ret.endsWith('[]') ? ', int* returnSize' : ''}) {\n    // ${p.platform} ${p.platformId}\n    \n}\n`;
  const go = `package main\n\nfunc ${f}(${ps.map(([n, t]) => `${n} ${MAP.go[t]}`).join(', ')}) ${MAP.go[p.ret]} {\n\t// ${p.platform} ${p.platformId}\n\t\n}\n`;
  return { python: py, javascript: js, java: jv, cpp, c, go, sql: '-- see the SQL tab' };
}

function build(): CodingProblem[] {
  const out: CodingProblem[] = [];
  for (const lang of SUPPORTED_LANGUAGES) {
    if (lang.id === 'sql') {
      SQL_SPECS.forEach((s, i) => out.push({
        id: `prob-sql-${i + 1}`, title: s.title, slug: `${s.slug}-sql`, difficulty: s.difficulty, category: s.category,
        platform: s.platform, platformId: s.platformId, targetLanguage: 'sql', languages: ['sql'],
        description: `${s.description}\n\n**Schema**\n\n\`\`\`\n${s.schema}\n\`\`\``,
        examples: [{ input: 'Run your query on the sample tables', output: s.expectedPreview }],
        constraints: ['Write a single SELECT statement.'], starterCode: { python: '', javascript: '', java: '', cpp: '', sql: s.starter },
        testCases: [{ input: s.slug, expectedOutput: s.expected }], hints: s.hints, timeComplexity: 'n/a', spaceComplexity: 'n/a',
        acceptedCount: 0, totalSubmissions: 0,
      }));
      continue;
    }
    PROBLEM_SPECS.forEach((p, i) => out.push({
      id: `prob-${lang.id}-${i + 1}`, title: p.title, slug: `${p.slug}-${lang.id}`, difficulty: p.difficulty, category: p.category,
      platform: p.platform, platformId: p.platformId, targetLanguage: lang.id, languages: [lang.id],
      description: `${p.description}\n\n**Function:** \`${p.fn}(${p.params.map(([n, t]) => `${n}: ${t}`).join(', ')}) → ${p.ret}\``,
      examples: p.examples, constraints: ['Return exactly the expected value (arrays as JSON).', 'Aim for the best complexity you can.'],
      starterCode: starter(p), testCases: p.tests, hints: p.hint ? [p.hint, 'Write the brute force first, then find the repeated work and remove it.'] : ['Start from the brute force, then look for a data structure that removes repeated work.'],
      timeComplexity: 'see editorial', spaceComplexity: 'see editorial', acceptedCount: 0, totalSubmissions: 0,
    }));
  }
  return out;
}

export const COMPLETE_PROBLEM_CATALOG = build();
export const ProblemBankService = {
  getAll: () => COMPLETE_PROBLEM_CATALOG,
  getByLanguage: (l: string) => COMPLETE_PROBLEM_CATALOG.filter(p => p.targetLanguage === l),
  getByPlatform: (pl: string) => (pl === 'All' ? COMPLETE_PROBLEM_CATALOG : COMPLETE_PROBLEM_CATALOG.filter(p => p.platform === pl)),
  getById: (id: string) => COMPLETE_PROBLEM_CATALOG.find(p => p.id === id),
  countByLanguage: (l: string) => COMPLETE_PROBLEM_CATALOG.filter(p => p.targetLanguage === l).length,
};
