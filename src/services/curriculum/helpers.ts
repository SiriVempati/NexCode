import { CourseModule } from '../../types';
// lesson = [title, explanation, code, [question, options, correctIndex, explanation]]
export type L = [string, string, string, [string, string[], number, string]];
export type M = [string, L[]];
export const buildModules = (prefix: string, lang: string, mods: M[]): CourseModule[] =>
  mods.map(([title, lessons], mi) => ({
    id: `${prefix}-mod-${mi + 1}`,
    title: `Module ${mi + 1}: ${title}`,
    lessons: lessons.map(([lt, content, code, q], li) => ({
      id: `${prefix}-les-${mi + 1}-${li + 1}`,
      title: `${mi + 1}.${li + 1} ${lt}`,
      duration: '15 min',
      language: lang,
      content,
      codeSnippet: code,
      quiz: [{ id: `${prefix}-q-${mi + 1}-${li + 1}`, question: q[0], options: q[1], correctIndex: q[2], explanation: q[3] }],
    })),
  }));
