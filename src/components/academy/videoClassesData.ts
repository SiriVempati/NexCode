export type VideoCategory = 'languages' | 'cs-fundamentals' | 'web-dev' | 'ai-ml' | 'cloud-devops' | 'placement';

export interface VideoClass {
  id: string;
  title: string;
  channel: string;
  category: VideoCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topics: string[];
  /** YouTube video id. Classes without one open a curated YouTube search instead of an embedded player. */
  youtubeId?: string;
  /** Search phrase used for the "find more" link. */
  query: string;
}

export const VIDEO_CATEGORIES: { id: 'all' | VideoCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Video Classes', icon: '🎬' },
  { id: 'languages', label: 'Programming Languages', icon: '💻' },
  { id: 'cs-fundamentals', label: 'CS Fundamentals & DSA', icon: '🌳' },
  { id: 'web-dev', label: 'Web & App Development', icon: '🌐' },
  { id: 'ai-ml', label: 'AI & Machine Learning', icon: '🧠' },
  { id: 'cloud-devops', label: 'Cloud, Docker & DevOps', icon: '☁️' },
  { id: 'placement', label: 'Placement & Aptitude', icon: '🎯' },
];

export const VIDEO_CLASSES: VideoClass[] = [
  { id: 'v-python', title: 'Python for Beginners: Full Course', channel: 'freeCodeCamp.org', category: 'languages', level: 'Beginner', topics: ['Variables', 'Functions', 'OOP', 'Files'], youtubeId: 'rfscVS0vtbw', query: 'python full course for beginners' },
  { id: 'v-js', title: 'JavaScript Full Course for Beginners', channel: 'freeCodeCamp.org', category: 'languages', level: 'Beginner', topics: ['ES6', 'DOM', 'Async', 'Projects'], youtubeId: 'PkZNo7MFNFg', query: 'javascript full course for beginners' },
  { id: 'v-java', title: 'Java Tutorial for Beginners', channel: 'Programming with Mosh', category: 'languages', level: 'Beginner', topics: ['Syntax', 'OOP', 'Collections'], youtubeId: 'eIrMbAQSU34', query: 'java tutorial for beginners' },
  { id: 'v-c', title: 'C Programming Tutorial for Beginners', channel: 'freeCodeCamp.org', category: 'languages', level: 'Beginner', topics: ['Pointers', 'Arrays', 'Memory'], youtubeId: 'KJgsSFOSQv0', query: 'c programming full course' },
  { id: 'v-cpp', title: 'C++ Tutorial for Beginners', channel: 'freeCodeCamp.org', category: 'languages', level: 'Beginner', topics: ['Syntax', 'Classes', 'STL'], youtubeId: 'vLnPwxZdW4Y', query: 'c++ full course for beginners' },
  { id: 'v-dsa', title: 'Algorithms and Data Structures Tutorial', channel: 'freeCodeCamp.org', category: 'cs-fundamentals', level: 'Intermediate', topics: ['Arrays', 'Trees', 'Sorting', 'Big-O'], youtubeId: '8hly31xKli0', query: 'data structures and algorithms full course' },
  { id: 'v-sql', title: 'SQL Full Database Course for Beginners', channel: 'freeCodeCamp.org', category: 'cs-fundamentals', level: 'Beginner', topics: ['Queries', 'Joins', 'Design'], youtubeId: 'HXV3zeQKqGY', query: 'sql full course for beginners' },
  { id: 'v-os', title: 'Operating Systems: Process, Scheduling & Memory', channel: 'YouTube search', category: 'cs-fundamentals', level: 'Intermediate', topics: ['Scheduling', 'Deadlocks', 'Paging'], query: 'operating systems full course placement' },
  { id: 'v-dbms', title: 'DBMS: Normalization, Transactions & Indexing', channel: 'YouTube search', category: 'cs-fundamentals', level: 'Intermediate', topics: ['Normal forms', 'ACID', 'Indexing'], query: 'dbms full course for placements' },
  { id: 'v-cn', title: 'Computer Networks: OSI, TCP/IP & HTTP', channel: 'YouTube search', category: 'cs-fundamentals', level: 'Intermediate', topics: ['OSI', 'TCP', 'DNS'], query: 'computer networks full course' },
  { id: 'v-react', title: 'React Course for Beginners', channel: 'freeCodeCamp.org', category: 'web-dev', level: 'Beginner', topics: ['Components', 'Hooks', 'State'], youtubeId: 'bMknfKXIFA8', query: 'react full course for beginners' },
  { id: 'v-node', title: 'Node.js and Express.js Full Course', channel: 'freeCodeCamp.org', category: 'web-dev', level: 'Intermediate', topics: ['Express', 'REST', 'Middleware'], youtubeId: 'Oe421EPjeBE', query: 'node js express full course' },
  { id: 'v-git', title: 'Git and GitHub for Beginners', channel: 'freeCodeCamp.org', category: 'web-dev', level: 'Beginner', topics: ['Commits', 'Branches', 'Pull requests'], youtubeId: 'RGOj5yH7evk', query: 'git and github tutorial for beginners' },
  { id: 'v-ml', title: 'Machine Learning for Everybody', channel: 'freeCodeCamp.org', category: 'ai-ml', level: 'Intermediate', topics: ['Regression', 'Classification', 'Neural nets'], youtubeId: 'i_LwzRVP7bg', query: 'machine learning full course' },
  { id: 'v-genai', title: 'Generative AI, LLMs & RAG Explained', channel: 'YouTube search', category: 'ai-ml', level: 'Intermediate', topics: ['LLMs', 'Prompting', 'RAG'], query: 'generative ai llm rag tutorial' },
  { id: 'v-docker', title: 'Docker Tutorial for Beginners', channel: 'freeCodeCamp.org', category: 'cloud-devops', level: 'Beginner', topics: ['Images', 'Containers', 'Compose'], youtubeId: 'fqMOX6JJhGo', query: 'docker tutorial for beginners' },
  { id: 'v-k8s', title: 'Kubernetes & CI/CD Fundamentals', channel: 'YouTube search', category: 'cloud-devops', level: 'Advanced', topics: ['Pods', 'Deployments', 'Pipelines'], query: 'kubernetes ci cd tutorial for beginners' },
  { id: 'v-apt', title: 'Quantitative Aptitude: Time, Work, Percentages', channel: 'YouTube search', category: 'placement', level: 'Beginner', topics: ['Shortcuts', 'Time & Work', 'Profit & Loss'], query: 'quantitative aptitude placement tricks' },
  { id: 'v-reason', title: 'Logical Reasoning: Series, Puzzles & Seating', channel: 'YouTube search', category: 'placement', level: 'Beginner', topics: ['Series', 'Puzzles', 'Blood relations'], query: 'logical reasoning placement preparation' },
  { id: 'v-hr', title: 'HR Interview: Tell Me About Yourself & More', channel: 'YouTube search', category: 'placement', level: 'Beginner', topics: ['Self intro', 'STAR method', 'Salary talk'], query: 'hr interview questions and answers for freshers' },
  { id: 'v-resume', title: 'Build an ATS-Friendly Fresher Resume', channel: 'YouTube search', category: 'placement', level: 'Beginner', topics: ['Format', 'Keywords', 'Projects'], query: 'ats friendly resume for freshers' },
];
