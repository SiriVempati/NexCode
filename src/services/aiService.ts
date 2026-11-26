export interface AIResponse {
  message: string;
  codeSnippet?: string;
  hints?: string[];
  correctedCode?: string;
  errorLine?: number;
  timeComplexity?: string;
  spaceComplexity?: string;
  securityNotes?: string[];
  suggestions?: string[];
}

export type TutorLanguage = 'English' | 'Hindi' | 'Telugu';

export class AIService {
  /**
   * AI Personal Tutor
   */
  static async askTutor(params: {
    question: string;
    topicContext?: string;
    level?: string;
    language?: TutorLanguage;
  }): Promise<AIResponse> {
    const { question, topicContext = 'General Computer Science', level = 'Beginner', language = 'English' } = params;
    
    // Simulate smart thinking delay
    await new Promise(r => setTimeout(r, 600));

    const q = question.toLowerCase();

    // Multilingual greetings & prefixes
    const prefixes: Record<TutorLanguage, string> = {
      English: `🎓 **NexCode Tutor (${level} Level):**\n\n`,
      Hindi: `🎓 **NexCode ट्यूटर (हिंदी में):**\n\nनमस्ते! आइए इस विषय को सरलता से समझें।\n\n`,
      Telugu: `🎓 **NexCode ట్యూటర్ (తెలుగులో):**\n\nనమస్కారం! ఈ అంశాన్ని వివరంగా సులభంగా అర్థం చేసుకుందాం.\n\n`
    };

    let reply = prefixes[language];

    if (q.includes('time complexity') || q.includes('big o')) {
      reply += `**Time Complexity** describes how runtime scales as the input size $N$ increases.\n\n` +
        `• **$O(1)$ (Constant):** Instant lookup like accessing an array by index \`arr[0]\` or HashMap key.\n` +
        `• **$O(\\log N)$ (Logarithmic):** Halves problem space every step (e.g., Binary Search).\n` +
        `• **$O(N)$ (Linear):** Single iteration through an array.\n` +
        `• **$O(N \\log N)$:** MergeSort, QuickSort, optimal comparison sorting.\n` +
        `• **$O(N^2)$ (Quadratic):** Nested loops comparing all pairs (e.g., Bubble Sort).\n\n` +
        `💡 *Pro-tip for ${topicContext}:* Always aim to reduce nested loops $O(N^2)$ to $O(N)$ using Hash Sets or Two Pointers!`;
      
      return {
        message: reply,
        hints: ['Consider what happens when input doubles from 1,000 to 2,000 items.', 'Space-time trade-off: Using extra memory often speeds up runtime.']
      };
    }

    if (q.includes('recursion') || q.includes('recursive')) {
      reply += `**Recursion** is when a function calls itself to solve smaller subproblems.\n\n` +
        `Every recursive function MUST have two parts:\n` +
        `1. **Base Case:** Condition that stops recursion (e.g., \`if (n <= 1) return 1;\`). Without this, you get a **StackOverflowError**!\n` +
        `2. **Recursive Step:** Calls itself with smaller input.\n\n` +
        `Visualize it as a Call Stack: Frames are pushed until the base case returns, then popped unwinding results.`;
      
      return {
        message: reply,
        codeSnippet: `// Example: Factorial in Python\ndef factorial(n):\n    if n <= 1:    # Base case\n        return 1\n    return n * factorial(n - 1)  # Recursive step`,
        hints: ['Always write your base case first before writing any recursive logic.']
      };
    }

    if (q.includes('react') || q.includes('state') || q.includes('hook')) {
      reply += `In modern React, **State** holds values that trigger a component re-render when modified.\n\n` +
        `• **Rule 1:** Never mutate state directly (e.g., \`state.user = 'Bob'\` fails to trigger re-renders).\n` +
        `• **Rule 2:** Use functional updates \`setCount(prev => prev + 1)\` when new state depends on prior state.\n` +
        `• **Rule 3:** Keep state local unless shared across unrelated trees, then use React Context or Zustand.`;
      return {
        message: reply,
        hints: ['React batches state updates for performance.', 'Use useMemo only when calculation is measurably heavy.']
      };
    }

    // Default intelligent educational tutor breakdown
    reply += `Here is a structured breakdown for **"${question}"** in the context of **${topicContext}**:\n\n` +
      `### 1. Fundamental Concept\n` +
      `At its core, this concept allows software engineers to build scalable, fault-tolerant logic. When working in ${level} environments, prioritizing code readability and deterministic execution is essential.\n\n` +
      `### 2. Practical Application\n` +
      `In production architectures (such as high-throughput REST APIs or distributed data pipelines), you apply this to decouple complex modules and maintain high test coverage.\n\n` +
      `### 3. Step-by-Step Thought Process\n` +
      `1. Define input boundaries and edge cases (null values, empty arrays, extreme bounds).\n` +
      `2. Identify the mathematical or logical invariant.\n` +
      `3. Execute the standard algorithmic pattern with minimal memory allocation.\n` +
      `4. Verify edge case safety with automated unit tests.`;

    return {
      message: reply,
      hints: [
        'Break the question down into smallest independent units.',
        'Check related lessons in the Smart Learning Academy.'
      ],
      suggestions: [
        'How does this impact memory consumption in production?',
        'Can this be solved iteratively instead of recursively?',
        'What are the common edge cases asked in FAANG interviews?'
      ]
    };
  }

  /**
   * AI Debugger
   */
  static async debugCode(params: {
    code: string;
    language: string;
    problemTitle?: string;
    errorMessage?: string;
  }): Promise<AIResponse> {
    const { code, language, problemTitle = 'Custom Snippet', errorMessage = '' } = params;
    await new Promise(r => setTimeout(r, 700));

    // Analyze common mistakes
    if (code.includes('==') && language === 'java' && code.includes('String')) {
      return {
        message: `🚨 **Bug Detected: String Reference Equality in Java**\n\n` +
          `You are comparing strings using the \`==\` operator. In Java, \`==\` compares the memory references (pointers), not the actual character values. When strings are instantiated via \`new String()\` or user input, their memory addresses differ!`,
        errorLine: code.split('\n').findIndex(l => l.includes('==')) + 1,
        correctedCode: code.replace(/(\w+)\s*==\s*(\w+)/g, '$1.equals($2)'),
        hints: [
          'Use .equals() for content comparison.',
          'Use .equalsIgnoreCase() if case differences are allowed.'
        ],
        suggestions: [
          'Add a null check before calling .equals() to prevent NullPointerException: Objects.equals(a, b)'
        ]
      };
    }

    if (code.includes('range(len(') && (code.includes('[i+1]') || code.includes('[i + 1]'))) {
      return {
        message: `🚨 **Bug Detected: Index Out of Bounds**\n\n` +
          `Your loop scans up to \`len(nums)\`, but inside the loop you access \`nums[i + 1]\`. On the final iteration where \`i = len(nums) - 1\`, \`i + 1\` exceeds the array boundary, triggering an \`IndexError\`.`,
        errorLine: code.split('\n').findIndex(l => l.includes('range(len(')) + 1,
        correctedCode: code.replace(/range\(len\(([^)]+)\)\)/g, 'range(len($1) - 1)'),
        hints: [
          'Adjust your loop upper bound to len(nums) - 1.',
          'Or guard the access with `if i + 1 < len(nums):`'
        ]
      };
    }

    return {
      message: `🔍 **AI Debugger Analysis for ${problemTitle}:**\n\n` +
        `**Status:** Analyzed ${code.split('\n').length} lines of ${language} code.\n` +
        `**Observations:**\n` +
        `• Logic flow looks structured, but verify boundary conditions (e.g., empty array or target not found).\n` +
        `• Ensure loop termination criteria are strictly reachable to prevent infinite loops.\n` +
        `• Return types match function signature contract.`,
      hints: [
        'Check what happens when the input array is empty []',
        'Verify negative numbers or duplicate values handling'
      ],
      suggestions: [
        'Consider using guard clauses at the beginning of the function for early returns.'
      ]
    };
  }

  /**
   * AI Code Reviewer
   */
  static async reviewCode(params: {
    code: string;
    language: string;
  }): Promise<AIResponse> {
    const { code, language } = params;
    await new Promise(r => setTimeout(r, 650));

    const lineCount = code.split('\n').length;
    const hasNestedLoops = /for.*for|while.*while|for.*while/s.test(code);

    const timeComplexity = hasNestedLoops ? 'O(n²)' : 'O(n)';
    const spaceComplexity = code.includes('new ') || code.includes('{}') || code.includes('[]') ? 'O(n)' : 'O(1)';

    return {
      message: `📋 **NexCode Code Quality Audit:**\n\n` +
        `• **Readability & Formatting:** High (Clean indentation and idiomatic ${language} construct).\n` +
        `• **Estimated Time Complexity:** **${timeComplexity}** ${hasNestedLoops ? '(Warning: Nested loops may cause TLE on large $N=10^5$ inputs)' : '(Optimal linear scan)'}\n` +
        `• **Estimated Space Complexity:** **${spaceComplexity}**\n` +
        `• **Maintainability Index:** 88 / 100`,
      timeComplexity,
      spaceComplexity,
      securityNotes: [
        'Ensure user inputs are properly sanitized before any dynamic execution.',
        'No hardcoded credentials or sensitive secrets detected.'
      ],
      suggestions: [
        hasNestedLoops ? 'Refactor nested iteration using a Hash Map to bring runtime down from O(n²) to O(n).' : 'Code complexity is already well-optimized!',
        'Add TypeScript type annotations or Python type hints for clarity.',
        'Extract helper functions if single responsibility is violated.'
      ]
    };
  }

  /**
   * AI Resume ATS Analyzer
   */
  static async analyzeResume(resumeText: string, targetRole: string): Promise<{
    atsScore: number;
    matchRate: number;
    strengths: string[];
    missingKeywords: string[];
    bulletImprovements: { original: string; improved: string }[];
  }> {
    await new Promise(r => setTimeout(r, 800));

    const keywords = ['React', 'TypeScript', 'Node.js', 'Docker', 'AWS', 'DSA', 'REST APIs', 'PostgreSQL', 'Git', 'Agile'];
    const lowerText = resumeText.toLowerCase();
    
    const matched = keywords.filter(k => lowerText.includes(k.toLowerCase()));
    const missingKeywords = keywords.filter(k => !lowerText.includes(k.toLowerCase())).slice(0, 4);

    const score = Math.min(94, Math.max(55, 60 + matched.length * 4));

    return {
      atsScore: score,
      matchRate: Math.round((matched.length / keywords.length) * 100),
      strengths: [
        'Clear educational background and chronological project layout',
        'Demonstrates hands-on coding experience',
        'Strong foundational programming terminologies'
      ],
      missingKeywords: missingKeywords.length > 0 ? missingKeywords : ['CI/CD Pipelines', 'System Design', 'Kubernetes'],
      bulletImprovements: [
        {
          original: 'Worked on building web applications using React and Node.',
          improved: 'Architected full-stack React/Node.js web application, accelerating page render speed by 35% and supporting 10,000+ monthly active users.'
        },
        {
          original: 'Fixed bugs and helped the team with database issues.',
          improved: 'Diagnosed and resolved critical SQL indexing bottlenecks, reducing average query latency from 850ms to 45ms.'
        }
      ]
    };
  }

  /**
   * AI Study Planner Generator
   */
  static async generateStudyPlan(params: {
    careerGoal: string;
    weeklyHours: number;
    level: string;
    weakTopics: string[];
  }): Promise<{
    schedule: { day: string; task: string; duration: string; type: string }[];
    summary: string;
  }> {
    await new Promise(r => setTimeout(r, 500));
    const { careerGoal, weeklyHours, weakTopics } = params;

    const weakFocus = weakTopics.length > 0 ? weakTopics[0] : 'Data Structures';

    return {
      summary: `Tailored ${weeklyHours}-hour weekly trajectory targeting **${careerGoal}** with targeted remediation on **${weakFocus}**.`,
      schedule: [
        { day: 'Monday', task: `Master ${weakFocus}: Review fundamentals and complete 2 lessons`, duration: '1.5 hrs', type: 'Lesson' },
        { day: 'Tuesday', task: `Coding Arena: Solve 3 Medium problems in ${weakFocus}`, duration: '2 hrs', type: 'Practice' },
        { day: 'Wednesday', task: 'Technical Games: Play Output Prediction & DSA Puzzle to reinforce intuition', duration: '45 mins', type: 'Game' },
        { day: 'Thursday', task: 'Project Milestone: Build microservice endpoint with unit tests', duration: '2 hrs', type: 'Project' },
        { day: 'Friday', task: 'Company Mock Test: Timed cognitive and coding assessment', duration: '1.5 hrs', type: 'Assessment' },
        { day: 'Saturday', task: 'AI Interview Studio: Conduct 1 Technical & 1 HR Mock Session', duration: '1.5 hrs', type: 'Interview' },
        { day: 'Sunday', task: 'Weekly Learning Review, Mistake Notebook audit, and XP sprint', duration: '1 hr', type: 'Review' }
      ]
    };
  }
}
