import { CompanyPrep } from '../../types';

/** Additional companies for the Placement Hub. Practice questions are simulated, so none are tagged as verified PYQs. */
type Seed = {
  id: string; name: string; tagline: string; logo: string; tier: CompanyPrep['tier'];
  eligibility: string;
  rounds: [string, string, string][];
  pattern: [string, number, number][];
  aptitude: string[]; technical: string[];
  mcqs: [string, string, string[], string, string][];
  coding: [string, 'Easy' | 'Medium' | 'Hard', string, string[]][];
  hr: [string, string, string][];
};

const build = (s: Seed): CompanyPrep => ({
  id: s.id, name: s.name, tagline: s.tagline, logo: s.logo, tier: s.tier,
  eligibilityCriteria: s.eligibility,
  hiringProcess: s.rounds.map(([roundName, description, duration]) => ({ roundName, description, duration })),
  assessmentPattern: s.pattern.map(([section, questionCount, durationMins]) => ({ section, questionCount, durationMins })),
  aptitudeTopics: s.aptitude,
  technicalTopics: s.technical,
  sampleQuestions: s.mcqs.map(([round, question, options, answer, explanation], i) => ({
    id: `${s.id}-q-${i + 1}`, round, question, options, answer, explanation, isVerifiedPreviousYear: false,
  })),
  codingRoundQuestions: s.coding.map(([title, difficulty, description, tags], i) => ({
    id: `${s.id}-code-${i + 1}`, title, difficulty, description, tags,
  })),
  hrQuestions: s.hr.map(([question, tips, bestAnswerApproach]) => ({ question, tips, bestAnswerApproach })),
});

const SEEDS: Seed[] = [
  {
    id: 'comp-wipro', name: 'Wipro', tagline: 'Wipro NLTH (National Level Talent Hunt) & Elite / Turbo hiring', logo: '🌀', tier: 'Service',
    eligibility: '60% or 6.0 CGPA in 10th, 12th and graduation. No active backlogs at the time of joining.',
    rounds: [
      ['Round 1: Online Assessment', 'Aptitude, written English, and a coding section.', '128 mins'],
      ['Round 2: Technical Interview', 'Project discussion, OOP, DBMS and one coding problem.', '30 mins'],
      ['Round 3: HR Interview', 'Communication, relocation, bond and joining details.', '15 mins'],
    ],
    pattern: [['Aptitude (Logical, Quant, Verbal)', 48, 48], ['Written Communication Test', 1, 20], ['Coding', 2, 60]],
    aptitude: ['Number Series', 'Ratio & Proportion', 'Seating Arrangement', 'Sentence Correction'],
    technical: ['OOP Concepts', 'DBMS & SQL Joins', 'Arrays & Strings', 'Basic Networking'],
    mcqs: [
      ['Technical MCQs', 'Which SQL clause filters groups after aggregation?', ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], 'HAVING', 'WHERE filters rows before grouping; HAVING filters the groups produced by GROUP BY.'],
      ['Aptitude', 'Find the next number: 3, 6, 11, 18, 27, ?', ['36', '38', '40', '42'], '38', 'Differences are 3, 5, 7, 9, so the next difference is 11 and 27 + 11 = 38.'],
    ],
    coding: [['Check Palindrome Number', 'Easy', 'Return true if an integer reads the same forwards and backwards without converting to a string.', ['Math']], ['Second Largest Element', 'Easy', 'Find the second largest distinct value in an array in one pass.', ['Arrays']]],
    hr: [['Are you willing to relocate and work in shifts?', 'Be honest but flexible; show that you understand client-driven support models.', 'Situation: past flexibility. Task: commitment. Action: how you adapted. Result: what you learned.']],
  },
  {
    id: 'comp-cognizant', name: 'Cognizant', tagline: 'Cognizant GenC, GenC Next & GenC Elevate hiring', logo: '💠', tier: 'Service',
    eligibility: '60% or 6.0 CGPA through 10th, 12th and graduation. Up to one standing arrear is allowed in some drives.',
    rounds: [
      ['Round 1: Online Assessment', 'Quantitative, logical, verbal, and a coding / pseudocode section.', '110 mins'],
      ['Round 2: Technical Interview', 'Programming basics, database queries and project walkthrough.', '30 mins'],
      ['Round 3: HR Interview', 'Behavioural questions and role fit.', '15 mins'],
    ],
    pattern: [['Quantitative & Logical Reasoning', 30, 35], ['Verbal Ability', 20, 20], ['Technical MCQ / Pseudocode', 20, 25], ['Coding', 2, 30]],
    aptitude: ['Percentages', 'Time, Speed & Distance', 'Data Interpretation', 'Para Jumbles'],
    technical: ['C / Java / Python Basics', 'SQL Queries', 'Data Structures', 'Software Testing Basics'],
    mcqs: [
      ['Technical MCQs', 'Which data structure uses FIFO ordering?', ['Stack', 'Queue', 'Tree', 'Graph'], 'Queue', 'A queue removes the element that was inserted first.'],
      ['Aptitude', 'A train 120 m long passes a pole in 6 seconds. What is its speed in km/h?', ['60', '72', '80', '90'], '72', 'Speed = 120 / 6 = 20 m/s = 72 km/h.'],
    ],
    coding: [['Reverse Words in a String', 'Easy', 'Reverse the order of words in a sentence while keeping each word intact.', ['Strings']], ['Count Vowels and Consonants', 'Easy', 'Count vowels and consonants in a given string.', ['Strings']]],
    hr: [['Why Cognizant?', 'Mention its scale, training academy and the range of domains you could work in.', 'Link two company facts to your learning goals and close with what you can contribute from day one.']],
  },
  {
    id: 'comp-accenture', name: 'Accenture', tagline: 'Associate Software Engineer & Advanced ASE hiring', logo: '🔺', tier: 'Service',
    eligibility: '65% or 6.5 CGPA in graduation. No active backlogs.',
    rounds: [
      ['Round 1: Cognitive & Technical Assessment', 'Cognitive ability, technical MCQs, and a coding section.', '90 mins'],
      ['Round 2: Communication Assessment', 'Spoken and written English evaluation.', '30 mins'],
      ['Round 3: Technical & HR Interview', 'Fundamentals, projects and cultural fit.', '30 mins'],
    ],
    pattern: [['Cognitive Ability', 50, 50], ['Technical Assessment (Pseudocode, Networking, Security)', 40, 40], ['Coding', 2, 45]],
    aptitude: ['Critical Reasoning', 'Number Systems', 'Profit & Loss', 'Reading Comprehension'],
    technical: ['Pseudocode Tracing', 'Cloud & Security Basics', 'Networking', 'DBMS'],
    mcqs: [
      ['Technical MCQs', 'Which layer of the OSI model is responsible for routing?', ['Data Link', 'Network', 'Transport', 'Session'], 'Network', 'The Network layer (Layer 3) handles logical addressing and routing.'],
      ['Aptitude', 'If 15% of a number is 90, what is 40% of it?', ['180', '210', '240', '270'], '240', 'The number is 600, and 40% of 600 is 240.'],
    ],
    coding: [['Find Missing Number', 'Easy', 'An array holds n distinct numbers from 0 to n. Find the missing one.', ['Arrays', 'Math']], ['Valid Parentheses', 'Easy', 'Check whether brackets in a string are balanced.', ['Stack']]],
    hr: [['Describe a time you worked in a team under pressure.', 'Pick a concrete college project and show your individual contribution.', 'STAR: set the deadline pressure, state your task, detail your actions, quantify the result.']],
  },
  {
    id: 'comp-capgemini', name: 'Capgemini', tagline: 'Capgemini Exceller & Analyst hiring', logo: '🔵', tier: 'Service',
    eligibility: '55% or 5.5 CGPA throughout. No active backlogs.',
    rounds: [
      ['Round 1: Online Assessment', 'Pseudocode, game-based aptitude and a behavioural assessment.', '90 mins'],
      ['Round 2: Communication Test', 'Voice-based English assessment.', '25 mins'],
      ['Round 3: Technical & HR Interview', 'Core fundamentals and background discussion.', '25 mins'],
    ],
    pattern: [['Game-Based Aptitude', 2, 20], ['Pseudocode & Technical MCQs', 25, 30], ['Behavioural Assessment', 1, 15], ['Coding (select roles)', 2, 45]],
    aptitude: ['Logical Puzzles', 'Pattern Recognition', 'Data Sufficiency', 'Verbal Reasoning'],
    technical: ['Pseudocode Output', 'Programming Fundamentals', 'DBMS', 'OS Basics'],
    mcqs: [
      ['Technical MCQs', 'What is the time complexity of binary search on a sorted array?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 'O(log n)', 'Each step halves the search range.'],
      ['Pseudocode', 'What is printed? x = 5; y = x++ + ++x; print(y)', ['10', '11', '12', '13'], '12', 'x++ yields 5 then x becomes 6; ++x makes it 7 and yields 7. 5 + 7 = 12.'],
    ],
    coding: [['Fibonacci Series', 'Easy', 'Print the first n Fibonacci numbers iteratively.', ['Loops']], ['Remove Duplicates from Array', 'Easy', 'Remove duplicates in place from a sorted array and return the new length.', ['Arrays', 'Two Pointers']]],
    hr: [['Where do you see yourself in five years?', 'Show growth within the organisation and realistic ambition.', 'Present a short ladder: skills in year one, ownership in year three, leadership in year five.']],
  },
  {
    id: 'comp-hcl', name: 'HCLTech', tagline: 'HCLTech Software Engineer & TechBee campus hiring', logo: '🟦', tier: 'Service',
    eligibility: '60% or 6.0 CGPA in 10th, 12th and graduation. No active backlogs.',
    rounds: [
      ['Round 1: Online Test', 'Aptitude, verbal and technical MCQs with coding.', '90 mins'],
      ['Round 2: Technical Interview', 'Data structures, DBMS, OS and projects.', '30 mins'],
      ['Round 3: HR Interview', 'Fit, flexibility and compensation discussion.', '15 mins'],
    ],
    pattern: [['Quantitative & Logical Aptitude', 30, 30], ['Verbal Ability', 15, 15], ['Technical MCQs', 20, 20], ['Coding', 2, 25]],
    aptitude: ['Averages', 'Permutation & Combination', 'Probability', 'Error Spotting'],
    technical: ['Data Structures', 'OS Scheduling', 'SQL', 'OOP'],
    mcqs: [
      ['Technical MCQs', 'Which scheduling algorithm can cause starvation of long processes?', ['Round Robin', 'Shortest Job First', 'FCFS', 'Multilevel Feedback with ageing'], 'Shortest Job First', 'SJF keeps preferring short jobs, so long jobs may wait indefinitely.'],
      ['Aptitude', 'In how many ways can 4 people be arranged in a row?', ['12', '16', '24', '48'], '24', '4! = 24.'],
    ],
    coding: [['Two Sum', 'Easy', 'Return indices of two numbers that add up to a target.', ['Hash Map']], ['Merge Two Sorted Arrays', 'Easy', 'Merge two sorted arrays into one sorted array.', ['Arrays', 'Two Pointers']]],
    hr: [['What are your strengths and weaknesses?', 'Pick a real weakness and show the step you are taking to improve it.', 'Strength with evidence, weakness with a mitigation plan and a measurable improvement.']],
  },
  {
    id: 'comp-microsoft', name: 'Microsoft', tagline: 'SDE / SDE Intern campus & off-campus hiring', logo: '🪟', tier: 'FAANG+',
    eligibility: 'Strong academics (typically 7.0+ CGPA), no active backlogs, and strong data structures and algorithms skills.',
    rounds: [
      ['Round 1: Online Coding Assessment', 'Two to three data structures and algorithms problems.', '90 mins'],
      ['Round 2: Technical Interview I', 'Problem solving on a shared editor, with complexity discussion.', '60 mins'],
      ['Round 3: Technical Interview II', 'Harder algorithms, design thinking and edge cases.', '60 mins'],
      ['Round 4: Hiring Manager Round', 'Behavioural questions, projects and growth mindset.', '45 mins'],
    ],
    pattern: [['Easy / Medium Coding', 2, 45], ['Medium / Hard Coding', 1, 45]],
    aptitude: ['Logical Puzzles', 'Probability Basics', 'Estimation'],
    technical: ['Trees & Graphs', 'Dynamic Programming', 'System Design Basics', 'OOP & Design Patterns'],
    mcqs: [
      ['Technical MCQs', 'What is the worst-case time complexity of quicksort?', ['O(n log n)', 'O(n)', 'O(n^2)', 'O(log n)'], 'O(n^2)', 'A consistently bad pivot gives unbalanced partitions, so the work becomes quadratic.'],
      ['Technical MCQs', 'Which traversal of a BST yields sorted order?', ['Preorder', 'Inorder', 'Postorder', 'Level order'], 'Inorder', 'Inorder visits left, node, right, giving ascending order in a BST.'],
    ],
    coding: [['Lowest Common Ancestor', 'Medium', 'Find the lowest common ancestor of two nodes in a binary tree.', ['Trees', 'Recursion']], ['LRU Cache', 'Medium', 'Design a cache with O(1) get and put using eviction of the least recently used key.', ['Design', 'Hash Map', 'Linked List']], ['Word Break', 'Medium', 'Decide whether a string can be segmented into dictionary words.', ['DP', 'Strings']]],
    hr: [['Tell me about a time you learned something new quickly.', 'Microsoft values a growth mindset: show curiosity and speed of learning.', 'STAR with emphasis on what you did to learn and how you applied it afterwards.']],
  },
  {
    id: 'comp-zoho', name: 'Zoho', tagline: 'Zoho Software Developer campus drive', logo: '🟥', tier: 'Product',
    eligibility: 'Open to all streams, no strict percentage cut-off in most drives. Programming ability matters most.',
    rounds: [
      ['Round 1: Aptitude & C Output Test', 'Logical and C programming output questions.', '60 mins'],
      ['Round 2: Programming Round', 'Four to five programs solved on a computer without frameworks.', '120 mins'],
      ['Round 3: Advanced Programming', 'Application-style problems such as a simple design or game logic.', '120 mins'],
      ['Round 4: Technical & HR', 'Code review of your solutions, projects and fit.', '40 mins'],
    ],
    pattern: [['Aptitude & Output Prediction', 30, 60], ['Programming Round', 5, 120], ['Advanced Programming', 2, 120]],
    aptitude: ['Pattern Printing Logic', 'Number Puzzles', 'Output Prediction'],
    technical: ['C Programming', 'Strings & Arrays', 'Recursion', 'Matrix Problems', 'Low-Level Design'],
    mcqs: [
      ['C Output', 'What does printf("%d", sizeof(char)) print on a standard system?', ['0', '1', '2', '4'], '1', 'sizeof(char) is always 1 by definition of the C standard.'],
      ['Aptitude', 'How many times does this loop run? for (i = 1; i < 100; i *= 2)', ['6', '7', '8', '99'], '7', 'i takes 1, 2, 4, 8, 16, 32, 64, which is 7 values.'],
    ],
    coding: [['Spiral Matrix Print', 'Medium', 'Print a matrix in spiral order without extra libraries.', ['Matrix']], ['Number to Words', 'Medium', 'Convert an integer up to 9 digits into English words.', ['Strings', 'Math']], ['Pattern Printing: Diamond', 'Easy', 'Print a diamond pattern of stars for a given n.', ['Loops']]],
    hr: [['Why do you want to work at a product company like Zoho?', 'Show interest in building products end to end and in their in-house stack.', 'Tie your projects to product thinking: users, trade-offs, and shipping.']],
  },
  {
    id: 'comp-flipkart', name: 'Flipkart', tagline: 'SDE-1 campus & Flipkart GRiD challenge', logo: '🛒', tier: 'Product',
    eligibility: 'Typically 7.0+ CGPA, no active backlogs, strong DSA and problem-solving fundamentals.',
    rounds: [
      ['Round 1: Online Coding Test', 'DSA problems and CS fundamentals MCQs.', '90 mins'],
      ['Round 2: Machine Coding', 'Build a working low-level design solution with clean code.', '90 mins'],
      ['Round 3: Problem Solving Interview', 'DSA discussion with optimisation follow-ups.', '60 mins'],
      ['Round 4: Hiring Manager', 'Design discussion, behavioural and project depth.', '45 mins'],
    ],
    pattern: [['DSA Coding', 2, 60], ['CS Fundamentals MCQs', 15, 30]],
    aptitude: ['Logical Puzzles', 'Probability'],
    technical: ['Graphs', 'Heaps & Greedy', 'Low-Level Design', 'DBMS & OS Fundamentals'],
    mcqs: [
      ['Technical MCQs', 'Which data structure is best for implementing a priority queue?', ['Array', 'Linked List', 'Heap', 'Stack'], 'Heap', 'A binary heap supports insert and extract-min in O(log n).'],
      ['Technical MCQs', 'Which isolation level prevents dirty reads but allows non-repeatable reads?', ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], 'Read Committed', 'Read Committed only exposes committed data, but re-reading may show changes.'],
    ],
    coding: [['Top K Frequent Elements', 'Medium', 'Return the k most frequent elements from an array.', ['Heap', 'Hash Map']], ['Number of Islands', 'Medium', 'Count connected groups of land in a grid.', ['Graphs', 'BFS/DFS']]],
    hr: [['Tell me about a project you are proud of and the trade-offs you made.', 'Be specific about decisions and why alternatives were rejected.', 'Context, options considered, decision, impact, and what you would change now.']],
  },
  {
    id: 'comp-deloitte', name: 'Deloitte', tagline: 'Deloitte USI Analyst & Technology Consulting hiring', logo: '🟢', tier: 'Service',
    eligibility: '60% or 6.0 CGPA throughout. No active backlogs.',
    rounds: [
      ['Round 1: Online Assessment', 'Aptitude, technical MCQs and a coding / SQL section.', '120 mins'],
      ['Round 2: Group Discussion / Case Study', 'Communication and structured thinking.', '30 mins'],
      ['Round 3: Technical & HR Interview', 'Fundamentals, projects and consulting mindset.', '40 mins'],
    ],
    pattern: [['Aptitude & Reasoning', 30, 40], ['Technical MCQs (DBMS, OS, Networks)', 25, 30], ['SQL / Coding', 2, 40]],
    aptitude: ['Data Interpretation', 'Logical Deduction', 'Business Maths'],
    technical: ['SQL', 'DBMS Normalisation', 'Cloud Basics', 'Excel & Analytics'],
    mcqs: [
      ['Technical MCQs', 'Which normal form removes partial dependency?', ['1NF', '2NF', '3NF', 'BCNF'], '2NF', '2NF requires that non-key attributes depend on the whole primary key, not part of it.'],
      ['Aptitude', 'Revenue grew from 80 to 100. What is the percentage increase?', ['20%', '25%', '30%', '15%'], '25%', '(100 - 80) / 80 = 25%.'],
    ],
    coding: [['Nth Highest Salary (SQL)', 'Medium', 'Write a query to find the nth highest distinct salary from an Employee table.', ['SQL']], ['Anagram Check', 'Easy', 'Check whether two strings are anagrams of each other.', ['Strings', 'Hash Map']]],
    hr: [['How would you handle a disagreement with a team member?', 'Show you listen first and use data to reach consensus.', 'Situation, perspectives heard, data-driven resolution, and a relationship that stayed strong.']],
  },
];

export const EXTRA_COMPANY_HUBS: CompanyPrep[] = SEEDS.map(build);
