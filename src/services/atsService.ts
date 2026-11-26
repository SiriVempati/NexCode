/**
 * Role-specific ATS scoring. Everything runs in the browser: the resume text is matched against a keyword
 * profile for the chosen role, then scored on keywords, structure, impact and readability.
 */
export interface RoleProfile {
  id: string;
  title: string;
  /** Each entry is a skill with the spellings that count as a match. */
  core: string[][];
  bonus: string[][];
}

const k = (...names: string[]) => names;

export const ROLE_PROFILES: RoleProfile[] = [
  { id: 'fullstack', title: 'Full Stack Developer',
    core: [k('React', 'reactjs', 'react.js'), k('JavaScript', 'js', 'es6'), k('Node.js', 'nodejs', 'node'), k('REST API', 'rest apis', 'restful'), k('SQL', 'mysql', 'postgresql', 'postgres'), k('HTML'), k('CSS', 'tailwind'), k('Git', 'github')],
    bonus: [k('TypeScript'), k('MongoDB'), k('Docker'), k('AWS', 'azure', 'gcp'), k('Express'), k('CI/CD', 'github actions', 'jenkins'), k('Redux'), k('Testing', 'jest', 'unit test')] },
  { id: 'frontend', title: 'Frontend Developer',
    core: [k('JavaScript', 'es6'), k('React', 'reactjs', 'vue', 'angular'), k('HTML'), k('CSS', 'sass', 'tailwind'), k('Responsive', 'mobile-first'), k('Git', 'github'), k('REST API', 'fetch', 'axios'), k('TypeScript')],
    bonus: [k('Redux', 'zustand', 'context api'), k('Next.js', 'nextjs'), k('Accessibility', 'a11y', 'wcag'), k('Webpack', 'vite'), k('Jest', 'testing library', 'cypress'), k('Figma'), k('Performance', 'lighthouse')] },
  { id: 'backend', title: 'Backend Developer',
    core: [k('Java', 'python', 'node.js', 'go', 'c#'), k('REST API', 'restful', 'microservices'), k('SQL', 'postgresql', 'mysql'), k('Database', 'mongodb', 'nosql'), k('Git'), k('Data Structures', 'dsa', 'algorithms'), k('Authentication', 'jwt', 'oauth'), k('Spring', 'django', 'flask', 'express')],
    bonus: [k('Docker'), k('Kubernetes'), k('Redis', 'caching'), k('Kafka', 'rabbitmq', 'message queue'), k('AWS', 'azure', 'gcp'), k('CI/CD'), k('System Design'), k('Unit Testing', 'junit', 'pytest')] },
  { id: 'sde', title: 'Software Engineer (SDE)',
    core: [k('Data Structures', 'dsa'), k('Algorithms'), k('Java', 'c++', 'python'), k('OOP', 'object oriented', 'object-oriented'), k('SQL', 'dbms', 'database'), k('Operating System', 'os'), k('Git'), k('Problem Solving', 'leetcode', 'codeforces', 'codechef')],
    bonus: [k('System Design'), k('Computer Networks', 'networking'), k('Multithreading', 'concurrency'), k('REST API'), k('Docker'), k('Agile', 'scrum'), k('Design Patterns'), k('Cloud', 'aws', 'azure', 'gcp')] },
  { id: 'data-analyst', title: 'Data Analyst',
    core: [k('SQL'), k('Excel', 'spreadsheet'), k('Python', 'r'), k('Power BI', 'tableau', 'looker'), k('Data Visualization', 'dashboard'), k('Statistics', 'statistical'), k('Data Cleaning', 'data wrangling', 'etl'), k('Pandas', 'numpy')],
    bonus: [k('A/B Testing', 'hypothesis testing'), k('Regression'), k('Google Analytics'), k('BigQuery', 'snowflake', 'redshift'), k('Storytelling', 'insights'), k('Matplotlib', 'seaborn', 'plotly')] },
  { id: 'data-scientist', title: 'Data Scientist / ML Engineer',
    core: [k('Python'), k('Machine Learning', 'ml'), k('Scikit-learn', 'sklearn'), k('Pandas', 'numpy'), k('Statistics', 'probability'), k('Deep Learning', 'neural network'), k('TensorFlow', 'pytorch', 'keras'), k('SQL')],
    bonus: [k('NLP', 'natural language'), k('Computer Vision', 'opencv'), k('MLOps', 'mlflow'), k('Feature Engineering'), k('Model Deployment', 'flask', 'fastapi'), k('LLM', 'transformers', 'langchain'), k('Docker'), k('Cloud', 'aws', 'azure', 'gcp')] },
  { id: 'ai-engineer', title: 'Generative AI Engineer',
    core: [k('Python'), k('LLM', 'large language model'), k('Prompt Engineering', 'prompting'), k('RAG', 'retrieval augmented', 'retrieval-augmented'), k('LangChain', 'llamaindex'), k('Vector Database', 'pinecone', 'faiss', 'chroma'), k('API', 'fastapi', 'flask'), k('Git')],
    bonus: [k('Fine-tuning', 'fine tuning', 'lora'), k('Transformers', 'hugging face'), k('Embeddings'), k('Agents', 'agentic'), k('Evaluation', 'evals'), k('Docker'), k('Cloud', 'aws', 'azure', 'gcp')] },
  { id: 'devops', title: 'DevOps / Cloud Engineer',
    core: [k('Linux'), k('Docker'), k('Kubernetes', 'k8s'), k('CI/CD', 'jenkins', 'github actions', 'gitlab ci'), k('AWS', 'azure', 'gcp'), k('Terraform', 'infrastructure as code', 'iac', 'ansible'), k('Git'), k('Shell', 'bash', 'scripting')],
    bonus: [k('Monitoring', 'prometheus', 'grafana'), k('Networking'), k('Python'), k('Helm'), k('Security', 'devsecops'), k('Logging', 'elk')] },
  { id: 'qa', title: 'QA / Test Engineer',
    core: [k('Manual Testing', 'test cases'), k('Automation', 'selenium', 'cypress', 'playwright'), k('Test Plan', 'test strategy'), k('Bug', 'defect', 'jira'), k('SQL'), k('API Testing', 'postman'), k('Agile', 'scrum'), k('Java', 'python', 'javascript')],
    bonus: [k('CI/CD'), k('JUnit', 'testng', 'pytest'), k('Performance Testing', 'jmeter'), k('BDD', 'cucumber'), k('Regression')] },
  { id: 'android', title: 'Android / Mobile Developer',
    core: [k('Kotlin', 'java', 'flutter', 'react native', 'swift'), k('Android', 'ios'), k('REST API', 'retrofit'), k('MVVM', 'mvc', 'clean architecture'), k('Git'), k('SQLite', 'room', 'local storage'), k('UI', 'xml', 'jetpack compose'), k('Firebase')],
    bonus: [k('Play Store', 'app store'), k('Unit Testing'), k('Coroutines', 'async'), k('Dependency Injection', 'hilt', 'dagger'), k('CI/CD')] },
  { id: 'cyber', title: 'Cybersecurity Analyst',
    core: [k('Network Security', 'networking'), k('Vulnerability', 'penetration testing', 'pentest'), k('SIEM', 'splunk'), k('OWASP'), k('Linux'), k('Cryptography', 'encryption'), k('Incident Response'), k('Firewall', 'ids', 'ips')],
    bonus: [k('Kali', 'metasploit', 'burp'), k('Python'), k('Compliance', 'iso 27001', 'nist'), k('Cloud Security'), k('CEH', 'security+', 'cissp')] },
  { id: 'ui-ux', title: 'UI/UX Designer',
    core: [k('Figma', 'adobe xd', 'sketch'), k('Wireframe', 'prototype'), k('User Research', 'usability'), k('Design System'), k('User Flow', 'journey'), k('Responsive'), k('Accessibility', 'a11y'), k('Typography', 'visual design')],
    bonus: [k('HTML', 'css'), k('A/B Testing'), k('Portfolio', 'behance', 'dribbble'), k('Interaction Design', 'motion')] },
  { id: 'business-analyst', title: 'Business Analyst',
    core: [k('Requirements', 'requirement gathering'), k('Stakeholder'), k('SQL'), k('Excel'), k('User Stories', 'brd', 'frd'), k('Process Mapping', 'workflow', 'uml'), k('Jira', 'confluence'), k('Agile', 'scrum')],
    bonus: [k('Power BI', 'tableau'), k('Data Analysis'), k('Documentation'), k('UAT'), k('Presentation', 'communication')] },
  { id: 'general-fresher', title: 'General IT Fresher (Service Companies)',
    core: [k('Java', 'python', 'c++', 'c'), k('SQL', 'dbms'), k('OOP', 'object oriented'), k('Data Structures'), k('HTML', 'css'), k('Git'), k('Operating System', 'os'), k('Project')],
    bonus: [k('Cloud'), k('Internship'), k('Certification', 'certified'), k('Hackathon'), k('Communication', 'teamwork', 'leadership'), k('Agile')] },
];

export interface AtsResult {
  atsScore: number;
  matchRate: number;
  role: string;
  breakdown: { label: string; score: number; max: number; note: string }[];
  matchedKeywords: string[];
  missingKeywords: string[];
  matchedBonus: string[];
  missingBonus: string[];
  sections: { name: string; found: boolean }[];
  strengths: string[];
  suggestions: string[];
  bulletImprovements: { original: string; improved: string }[];
  wordCount: number;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Matches a term on word boundaries, tolerant of symbols such as c++, node.js and ci/cd. */
const hasTerm = (text: string, term: string): boolean => {
  const t = term.toLowerCase();
  const re = new RegExp(`(^|[^a-z0-9+#])${esc(t)}($|[^a-z0-9+#])`, 'i');
  return re.test(text);
};
const hasAny = (text: string, names: string[]) => names.some(n => hasTerm(text, n));

const ACTION_VERBS = ['developed', 'built', 'designed', 'implemented', 'created', 'led', 'optimized', 'optimised', 'reduced', 'improved', 'increased', 'automated', 'deployed', 'architected', 'integrated', 'launched', 'analyzed', 'analysed', 'managed', 'engineered', 'migrated', 'delivered', 'collaborated', 'achieved', 'resolved'];

const SECTION_PATTERNS: [string, RegExp][] = [
  ['Contact details (email / phone)', /(@[a-z0-9.-]+\.[a-z]{2,})|(\+?\d[\d\s-]{8,}\d)/i],
  ['Education', /\b(education|b\.?tech|b\.?e\.?|b\.?sc|m\.?tech|mca|bca|cgpa|gpa|university|college|degree)\b/i],
  ['Skills', /\b(skills|technical skills|technologies|tech stack|tools)\b/i],
  ['Projects', /\b(projects?|capstone|portfolio)\b/i],
  ['Experience / Internships', /\b(experience|internship|intern|work history|employment|trainee)\b/i],
  ['Certifications / Achievements', /\b(certifications?|certified|achievements?|awards?|hackathon|rank|scholarship)\b/i],
];

export const analyzeResumeForRole = (rawText: string, role: RoleProfile): AtsResult => {
  const text = rawText.replace(/ /g, ' ');
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const coreHits = role.core.filter(g => hasAny(lower, g));
  const bonusHits = role.bonus.filter(g => hasAny(lower, g));
  const matchedKeywords = coreHits.map(g => g[0]);
  const missingKeywords = role.core.filter(g => !hasAny(lower, g)).map(g => g[0]);
  const matchedBonus = bonusHits.map(g => g[0]);
  const missingBonus = role.bonus.filter(g => !hasAny(lower, g)).map(g => g[0]);

  // 1. Role keywords (45) and bonus keywords (15)
  const kwScore = Math.round((coreHits.length / role.core.length) * 45);
  const bonusScore = Math.round((bonusHits.length / role.bonus.length) * 15);

  // 2. Structure (15)
  const sections = SECTION_PATTERNS.map(([name, re]) => ({ name, found: re.test(text) }));
  const structScore = Math.round((sections.filter(s => s.found).length / sections.length) * 15);

  // 3. Impact: quantified achievements (10) and action verbs (5)
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const bullets = lines.filter(l => /^[-•*▪●–·]/.test(l) || (l.split(/\s+/).length >= 6 && /^[A-Za-z]/.test(l)));
  const quantified = bullets.filter(b => /\d+\s?(%|x|\+|k\b|users|ms|hrs?|days|months|lakh|million)|\b\d{2,}\b/i.test(b));
  const impactScore = bullets.length ? Math.min(10, Math.round((quantified.length / Math.max(3, Math.min(bullets.length, 8))) * 10)) : 0;
  const verbHits = ACTION_VERBS.filter(v => hasTerm(lower, v)).length;
  const verbScore = Math.min(5, Math.round((verbHits / 6) * 5));

  // 4. Length and readability (10)
  let lenScore = 10;
  if (wordCount < 150) lenScore = 3;
  else if (wordCount < 250) lenScore = 7;
  else if (wordCount > 1100) lenScore = 6;

  const total = Math.min(100, kwScore + bonusScore + structScore + impactScore + verbScore + lenScore);

  const breakdown = [
    { label: `Role keywords (${role.title})`, score: kwScore, max: 45, note: `${coreHits.length} of ${role.core.length} core skills found` },
    { label: 'Bonus skills', score: bonusScore, max: 15, note: `${bonusHits.length} of ${role.bonus.length} nice-to-have skills found` },
    { label: 'Resume structure', score: structScore, max: 15, note: `${sections.filter(s => s.found).length} of ${sections.length} key sections detected` },
    { label: 'Quantified impact', score: impactScore, max: 10, note: `${quantified.length} bullet(s) contain numbers or metrics` },
    { label: 'Action verbs', score: verbScore, max: 5, note: `${verbHits} strong action verbs used` },
    { label: 'Length & readability', score: lenScore, max: 10, note: `${wordCount} words${wordCount < 250 ? ' (a little short)' : wordCount > 1100 ? ' (too long for a fresher resume)' : ''}` },
  ];

  const strengths: string[] = [];
  if (coreHits.length / role.core.length >= 0.6) strengths.push(`Covers ${coreHits.length} of ${role.core.length} core skills recruiters search for in a ${role.title}.`);
  if (quantified.length >= 2) strengths.push('Uses numbers and metrics to show the impact of your work.');
  if (sections.filter(s => s.found).length >= 5) strengths.push('Clear resume structure with the sections ATS parsers expect.');
  if (verbHits >= 5) strengths.push('Strong action verbs make your bullets scannable.');
  if (bonusHits.length >= 3) strengths.push('Includes several bonus skills that set you apart for this role.');

  const suggestions: string[] = [];
  if (missingKeywords.length) suggestions.push(`Add these core ${role.title} keywords where they are truthful: ${missingKeywords.slice(0, 5).join(', ')}.`);
  sections.filter(s => !s.found).forEach(s => suggestions.push(`Add a clear "${s.name}" section using a standard heading.`));
  if (quantified.length < 2) suggestions.push('Quantify at least 3 bullets (for example "reduced load time by 35%" or "served 500+ users").');
  if (verbHits < 4) suggestions.push('Start each bullet with an action verb such as Built, Designed, Implemented or Optimized.');
  if (wordCount < 250) suggestions.push('Your resume looks thin. Add project details, your tech stack and the outcome of each project.');
  if (wordCount > 1100) suggestions.push('Trim the resume to one page (about 400 to 700 words) for fresher roles.');
  if (missingBonus.length) suggestions.push(`Stand out with bonus skills: ${missingBonus.slice(0, 4).join(', ')}.`);

  // Weak bullets from the resume itself, with a rewrite pattern tied to the role
  const weak = bullets.filter(b => !quantified.includes(b)).slice(0, 2);
  const focus = (matchedKeywords[0] || role.core[0][0]);
  const bulletImprovements = weak.map(original => {
    const clean = original.replace(/^[-•*▪●–·]\s*/, '');
    return {
      original: clean,
      improved: `${clean.replace(/[.\s]+$/, '')}, using ${focus}, and quantify the result (for example "cutting response time by 30%" or "supporting 500+ users").`,
    };
  });

  return {
    atsScore: total,
    matchRate: Math.round((coreHits.length / role.core.length) * 100),
    role: role.title,
    breakdown,
    matchedKeywords, missingKeywords, matchedBonus, missingBonus,
    sections, strengths, suggestions, bulletImprovements, wordCount,
  };
};

/** Extracts plain text from a PDF, DOCX or TXT file entirely in the browser. */
export const extractResumeText = async (file: File): Promise<string> => {
  const name = file.name.toLowerCase();
  if (name.endsWith('.txt') || name.endsWith('.md') || file.type.startsWith('text/')) return file.text();

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    const pdfjs = await import('pdfjs-dist');
    const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const pages: string[] = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const content = await (await doc.getPage(p)).getTextContent();
      let line = '';
      const out: string[] = [];
      for (const it of content.items as any[]) {
        line += it.str + (it.hasEOL ? '' : ' ');
        if (it.hasEOL) { out.push(line.trim()); line = ''; }
      }
      if (line.trim()) out.push(line.trim());
      pages.push(out.join('\n'));
    }
    return pages.join('\n');
  }

  if (name.endsWith('.docx')) {
    const mammoth: any = await import('mammoth/mammoth.browser');
    const res = await (mammoth.default || mammoth).extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return res.value as string;
  }

  throw new Error('Unsupported file type. Please upload a PDF, DOCX or TXT resume.');
};
