import { INITIAL_COURSES } from '../../services/mockData';
import { QuizQuestion, User } from '../../types';

export interface Reqs { courseId?: string; lang?: string; lessonPct: number; problems: number; examPct: number; examSize: number }
export interface BuiltTrack {
  id: string; title: string; category: 'Platform' | 'Partner' | 'Industry'; issuer: string; skills: string[];
  grade: 'Distinction' | 'Merit' | 'Pass'; description: string; minXpRequired: number; reqs: Reqs;
}

const LANGS: [string, string, string, string[]][] = [
  ['course-python', 'python', 'Python', ['Syntax', 'OOP', 'Generators', 'Decorators', 'asyncio']],
  ['course-java', 'java', 'Java', ['Collections', 'Streams', 'JVM', 'Concurrency', 'Spring Boot']],
  ['course-c-lang', 'c', 'C', ['Pointers', 'malloc/free', 'Structs', 'Bit manipulation']],
  ['course-cpp', 'cpp', 'C++', ['RAII', 'STL', 'Templates', 'Smart pointers']],
  ['course-js-ts', 'javascript', 'JavaScript & TypeScript', ['Event loop', 'Closures', 'Promises', 'TypeScript']],
  ['course-go', 'go', 'Go', ['Goroutines', 'Channels', 'Interfaces', 'Generics']],
  ['course-sql', 'sql', 'SQL', ['Joins', 'Window functions', 'Indexes', 'Transactions']],
];

export const BUILT_TRACKS: BuiltTrack[] = [
  ...LANGS.flatMap(([courseId, lang, name, skills]) => [
    { id: `cert-${lang}-assoc`, title: `${name} Associate Developer`, category: 'Platform' as const, issuer: 'NexCode Academy', skills, grade: 'Pass' as const,
      description: `Complete 60% of the ${name} course, solve 5 ${name} problems in the Coding Arena and pass a 60% final exam.`, minXpRequired: 0,
      reqs: { courseId, lang, lessonPct: 60, problems: 5, examPct: 60, examSize: 8 } },
    { id: `cert-${lang}-pro`, title: `${name} Professional Developer`, category: 'Industry' as const, issuer: 'NexCode Academy', skills: [...skills, 'Problem solving'], grade: 'Distinction' as const,
      description: `Complete the full ${name} course, solve 25 ${name} problems and pass an 80% proctor-style final exam.`, minXpRequired: 0,
      reqs: { courseId, lang, lessonPct: 100, problems: 25, examPct: 80, examSize: 12 } },
  ]),
  { id: 'cert-dsa-problem-solver', title: 'Problem Solving Certificate (all languages)', category: 'Partner', issuer: 'NexCode Academy',
    skills: ['Arrays', 'DP', 'Graphs', 'Binary Search', 'Greedy'], grade: 'Merit',
    description: 'Solve 50 Coding Arena problems across any languages and pass a 70% algorithms exam.', minXpRequired: 0,
    reqs: { courseId: 'course-dsa', lessonPct: 0, problems: 50, examPct: 70, examSize: 10 } },
];

export interface Progress { lessonsDone: number; lessonsTotal: number; lessonPct: number; solved: number; examPassed: boolean; ready: boolean; needsExam: boolean }
const key = (u: User, t: string) => `sv_exam_pass_${u.id}_${t}`;
export const hasPassedExam = (u: User, t: string) => { try { return localStorage.getItem(key(u, t)) === '1'; } catch { return false; } };
export const savePassedExam = (u: User, t: string) => { try { localStorage.setItem(key(u, t), '1'); } catch { /* storage unavailable */ } };

export function progressFor(u: User, t: BuiltTrack): Progress {
  const course = INITIAL_COURSES.find(c => c.id === t.reqs.courseId);
  const ids = course ? course.modules.flatMap(m => m.lessons.map(l => l.id)) : [];
  const done = ids.filter(id => u.completedLessonIds.includes(id)).length;
  const pct = ids.length ? Math.round((done / ids.length) * 100) : 100;
  const solved = new Set(u.solvedProblemIds.filter(id => !t.reqs.lang || id.startsWith(`prob-${t.reqs.lang}-`)).map(id => id.replace(/^prob-[a-z]+-/, ''))).size;
  const examPassed = hasPassedExam(u, t.id);
  const prereq = pct >= t.reqs.lessonPct && solved >= t.reqs.problems;
  return { lessonsDone: done, lessonsTotal: ids.length, lessonPct: pct, solved, examPassed, ready: prereq && examPassed, needsExam: prereq && !examPassed };
}

export function examQuestions(t: BuiltTrack): QuizQuestion[] {
  const course = INITIAL_COURSES.find(c => c.id === t.reqs.courseId);
  const pool = course ? course.modules.flatMap(m => m.lessons.flatMap(l => l.quiz ?? [])) : [];
  return [...pool].sort(() => Math.random() - 0.5).slice(0, t.reqs.examSize);
}
