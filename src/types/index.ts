export type UserRole = 'student' | 'admin' | 'instructor' | 'mentor' | 'recruiter';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  careerGoal: string;
  learningLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  streakCount: number;
  xp: number;
  learningPoints: number;
  rank: number;
  college?: string;
  profileCompletion: number;
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  solvedProblemIds: string[];
  earnedBadgeIds: string[];
  certificates: Certificate[];
  weakTopics: string[];
  interviewReadinessScore: number;
  placementProgress: number;
  dailyMissions: DailyMission[];
  createdAt: string;
  company?: string;
  title?: string;
  password?: string;
}

export interface DailyMission {
  id: string;
  title: string;
  targetCount: number;
  currentCount: number;
  xpReward: number;
  category: 'lesson' | 'coding' | 'game' | 'assessment' | 'streak';
  isCompleted: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'learning' | 'coding' | 'streak' | 'game' | 'interview' | 'special';
  unlockedAt?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  codeSnippet?: string;
  language?: string;
  videoUrl?: string;
  completed?: boolean;
  quiz?: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: 'languages' | 'cs-fundamentals' | 'web-dev' | 'ai-ml' | 'cloud-devops' | 'placement';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  icon: string;
  color: string;
  prerequisites: string[];
  totalLessons: number;
  modules: CourseModule[];
  skillsGained: string[];
  instructorName: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  slug: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  platform?: 'LeetCode' | 'CodeChef' | 'HackerRank' | 'Code Mantra';
  platformId?: string;
  targetLanguage?: string;
  languages?: string[];
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  starterCode: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
    c?: string;
    sql?: string;
    go?: string;
  };
  testCases: {
    input: string;
    expectedOutput: string;
    isHidden?: boolean;
  }[];
  hints: string[];
  timeComplexity: string;
  spaceComplexity: string;
  acceptedCount: number;
  totalSubmissions: number;
}

export interface Submission {
  id: string;
  problemId: string;
  problemTitle: string;
  language: string;
  code: string;
  status: 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Time Limit Exceeded';
  runtime: number; // in ms
  memory: string;
  passedTests: number;
  totalTests: number;
  timestamp: string;
}

export interface MistakeEntry {
  id: string;
  problemId: string;
  problemTitle: string;
  date: string;
  language: string;
  errorType: string;
  userMistake: string;
  correctionKey: string;
}

export type GameType = 
  | 'py-output' 
  | 'java-debug' 
  | 'find-error' 
  | 'sql-challenge' 
  | 'dsa-puzzle'
  | 'ds-matching'
  | 'net-sim'
  | 'os-challenge'
  | 'cyber-puzzle'
  | 'aptitude-speed'
  | 'quiz-battle'
  | 'logic-building'
  | 'algo-visualizer'
  | 'code-completion'
  | 'flashcard-battle';

export interface GameChallenge {
  id: string;
  gameType: GameType;
  title: string;
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  xpReward: number;
  timeLimitSec: number;
}

export interface CompanyPrep {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  tier: 'Service' | 'Product' | 'FAANG+';
  hiringProcess: {
    roundName: string;
    description: string;
    duration: string;
  }[];
  eligibilityCriteria: string;
  assessmentPattern: {
    section: string;
    questionCount: number;
    durationMins: number;
  }[];
  aptitudeTopics: string[];
  technicalTopics: string[];
  sampleQuestions: {
    id: string;
    round: string;
    question: string;
    options?: string[];
    answer: string;
    explanation: string;
    isVerifiedPreviousYear: boolean;
    yearSource?: string;
  }[];
  codingRoundQuestions: {
    id: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    description: string;
    tags: string[];
  }[];
  hrQuestions: {
    question: string;
    tips: string;
    bestAnswerApproach: string;
  }[];
}

export interface InterviewSession {
  id: string;
  type: 'HR' | 'Technical' | 'Coding' | 'Resume-based' | 'Company-specific' | 'Behavioral';
  companyTarget?: string;
  targetRole: string;
  difficulty: 'Junior' | 'Mid' | 'Senior';
  questions: {
    id: string;
    question: string;
    category: string;
    expectedKeyPoints: string[];
    userAnswer?: string;
    feedback?: {
      score: number; // 0-100
      technicalAccuracy: number;
      clarityRelevance: number;
      communicationRating: 'Excellent' | 'Good' | 'Needs Improvement';
      strengths: string[];
      missingConcepts: string[];
      betterApproach: string;
    };
  }[];
  overallScore?: number;
  summaryFeedback?: string;
  completedAt?: string;
}

export interface ProjectTrack {
  id: string;
  title: string;
  category: 'AI / ML' | 'Web Development' | 'App Development' | 'Cybersecurity' | 'Cloud / DevOps' | 'IoT / Blockchain';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  techStack: string[];
  estimatedHours: number;
  milestones: {
    id: string;
    title: string;
    description: string;
    deliverable: string;
    isCompleted: boolean;
  }[];
  githubRepoUrl?: string;
  aiReviewScore?: number;
  aiFeedback?: string;
}

export interface Certificate {
  id: string; // Unique Verifiable ID, e.g., SKV-2026-9812A
  userId: string;
  studentName: string;
  title: string;
  category: 'Platform' | 'Partner' | 'Industry';
  issuer: string;
  issuedDate: string;
  skills: string[];
  grade: 'Distinction' | 'Merit' | 'Pass';
  qrCodeVerificationUrl: string;
  status: 'Valid' | 'Revoked';
  designStyle?: 'classic-gold' | 'cyber-neon' | 'modern-minimal';
  blockchainHash?: string;
  signatureName?: string;
  signatureRole?: string;
  partnerName?: string;
  partnerLogo?: string;
  credentialUrl?: string;
}

export interface SkillPassport {
  userId: string;
  studentName: string;
  headline: string;
  bio: string;
  isPublicToRecruiters: boolean;
  shareableToken: string;
  verifiedSkills: {
    skill: string;
    proficiency: 'Beginner' | 'Proficient' | 'Advanced' | 'Master';
    score: number; // 0-100
    evidenceCount: number; // problems solved, projects verified
  }[];
  radarData: {
    attribute: string;
    score: number;
  }[];
  projectsCount: number;
  certificatesCount: number;
  problemsSolved: number;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  category: 'Doubt' | 'Discussion' | 'Project' | 'Career' | 'Resource';
  title: string;
  content: string;
  codeSnippet?: string;
  tags: string[];
  upvotes: number;
  hasUserUpvoted?: boolean;
  comments: {
    id: string;
    authorName: string;
    authorAvatar: string;
    authorRole: string;
    content: string;
    timestamp: string;
    isSolution?: boolean;
  }[];
  timestamp: string;
}

export interface CareerPath {
  id: string;
  title: string;
  demandLevel: 'Very High' | 'High' | 'Growing';
  avgSalaryRange: string;
  description: string;
  coreSkills: string[];
  recommendedCourses: string[];
  recommendedProjects: string[];
  topHiringCompanies: string[];
  certificationsTarget: string[];
}
