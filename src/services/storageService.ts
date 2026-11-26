import { User, Submission, MistakeEntry, Certificate, DailyMission, UserRole } from '../types';
import { INITIAL_CERTIFICATES } from './mockData';

const USER_SESSION_KEY = 'nexcode_user_session';
const USERS_REGISTRY_KEY = 'nexcode_users_registry';
const SUBMISSIONS_KEY = 'nexcode_submissions';
const MISTAKES_KEY = 'nexcode_mistake_notebook';

export const PREDEFINED_USERS: User[] = [
  // 1. Student
  {
    id: 'user-student',
    name: 'Alex Mercer',
    email: 'student@nexcode.ai',
    password: 'password123',
    role: 'student',
    title: 'Computer Science Scholar',
    college: 'National Institute of Technology',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Full Stack Software Engineer',
    learningLevel: 'Intermediate',
    streakCount: 14,
    xp: 3120,
    learningPoints: 480,
    rank: 12,
    profileCompletion: 92,
    enrolledCourseIds: ['course-python', 'course-js-ts', 'course-dsa', 'course-fullstack', 'course-ai-genai'],
    completedLessonIds: ['py-les-1', 'py-les-2', 'js-les-1', 'dsa-les-1', 'ai-les-1'],
    solvedProblemIds: ['prob-1', 'prob-2', 'prob-3'],
    earnedBadgeIds: ['badge-streak-7', 'badge-dsa-novice', 'badge-first-cert'],
    certificates: INITIAL_CERTIFICATES,
    weakTopics: ['Dynamic Programming', 'TCP/IP Handshake', 'SQL Subqueries'],
    interviewReadinessScore: 82,
    placementProgress: 72,
    dailyMissions: [
      { id: 'm-1', title: 'Complete 2 Python Lessons', targetCount: 2, currentCount: 2, xpReward: 50, category: 'lesson', isCompleted: true },
      { id: 'm-2', title: 'Solve 1 Medium Coding Problem', targetCount: 1, currentCount: 1, xpReward: 75, category: 'coding', isCompleted: true },
      { id: 'm-3', title: 'Play 1 Technical Game in Game Zone', targetCount: 1, currentCount: 1, xpReward: 35, category: 'game', isCompleted: true },
      { id: 'm-4', title: 'Maintain Today\'s Learning Streak', targetCount: 1, currentCount: 1, xpReward: 25, category: 'streak', isCompleted: true }
    ],
    createdAt: '2026-09-01T10:00:00Z'
  },

  // 2. Recruiter
  {
    id: 'user-recruiter',
    name: 'Elena Vance',
    email: 'recruiter@nexcode.ai',
    password: 'password123',
    role: 'recruiter',
    company: 'Amazon Web Services / FAANG Hiring Partner',
    title: 'Senior Technical Talent Acquisition Partner',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Hiring Software Engineers',
    learningLevel: 'Advanced',
    streakCount: 30,
    xp: 8400,
    learningPoints: 1200,
    rank: 1,
    profileCompletion: 100,
    enrolledCourseIds: [],
    completedLessonIds: [],
    solvedProblemIds: [],
    earnedBadgeIds: [],
    certificates: [],
    weakTopics: [],
    interviewReadinessScore: 98,
    placementProgress: 100,
    dailyMissions: [],
    createdAt: '2026-08-15T10:00:00Z'
  },

  // 3. Admin
  {
    id: 'user-admin',
    name: 'Marcus Vance',
    email: 'admin@nexcode.ai',
    password: 'password123',
    role: 'admin',
    title: 'Super Administrator & Governance Lead',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Platform Leadership',
    learningLevel: 'Advanced',
    streakCount: 45,
    xp: 15400,
    learningPoints: 5000,
    rank: 1,
    profileCompletion: 100,
    enrolledCourseIds: [],
    completedLessonIds: [],
    solvedProblemIds: [],
    earnedBadgeIds: [],
    certificates: [],
    weakTopics: [],
    interviewReadinessScore: 100,
    placementProgress: 100,
    dailyMissions: [],
    createdAt: '2026-07-01T10:00:00Z'
  },

  // 4. Instructor
  {
    id: 'user-instructor',
    name: 'Dr. Sarah Jenkins',
    email: 'instructor@nexcode.ai',
    password: 'password123',
    role: 'instructor',
    title: 'Lead Faculty - Algorithms & Artificial Intelligence',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Curriculum Excellence',
    learningLevel: 'Advanced',
    streakCount: 22,
    xp: 9800,
    learningPoints: 2100,
    rank: 3,
    profileCompletion: 100,
    enrolledCourseIds: ['course-python', 'course-ai-genai'],
    completedLessonIds: ['py-les-1', 'py-les-2'],
    solvedProblemIds: ['prob-1', 'prob-2', 'prob-3', 'prob-4'],
    earnedBadgeIds: [],
    certificates: [],
    weakTopics: [],
    interviewReadinessScore: 95,
    placementProgress: 95,
    dailyMissions: [],
    createdAt: '2026-08-01T10:00:00Z'
  },

  // 5. Mentor
  {
    id: 'user-mentor',
    name: 'Vikram Mehta',
    email: 'mentor@nexcode.ai',
    password: 'password123',
    role: 'mentor',
    title: 'Staff Software Architect & Senior Career Mentor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Engineering Leadership & Mentorship',
    learningLevel: 'Advanced',
    streakCount: 18,
    xp: 7500,
    learningPoints: 1400,
    rank: 6,
    profileCompletion: 100,
    enrolledCourseIds: ['course-java', 'course-cloud-devops'],
    completedLessonIds: ['java-les-1', 'cloud-les-1'],
    solvedProblemIds: ['prob-1', 'prob-4'],
    earnedBadgeIds: [],
    certificates: [],
    weakTopics: [],
    interviewReadinessScore: 96,
    placementProgress: 98,
    dailyMissions: [],
    createdAt: '2026-08-10T10:00:00Z'
  }
];

export class StorageService {
  static getAllUsers(): User[] {
    const raw = localStorage.getItem(USERS_REGISTRY_KEY);
    if (!raw) {
      localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(PREDEFINED_USERS));
      return PREDEFINED_USERS;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return PREDEFINED_USERS;
    }
  }

  static saveAllUsers(users: User[]): void {
    localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(users));
  }

  /** The signed-in user, or null when nobody is signed in (the app then shows the login page). */
  static getSessionUser(): User | null {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as User;
      return parsed && parsed.id && parsed.role ? parsed : null;
    } catch {
      return null;
    }
  }

  static clearSession(): void {
    localStorage.removeItem(USER_SESSION_KEY);
  }

  /** Used by the progress helpers below; they only run after sign-in. */
  static getUser(): User {
    return this.getSessionUser() ?? PREDEFINED_USERS[0];
  }

  static saveUser(user: User): void {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
    // also sync in registry
    const all = this.getAllUsers();
    const idx = all.findIndex(u => u.id === user.id || u.email === user.email);
    if (idx >= 0) {
      all[idx] = user;
    } else {
      all.push(user);
    }
    this.saveAllUsers(all);
  }

  /** Returns the user and starts a session, or null for bad credentials. 'role-mismatch' means the password was right
   *  but the account belongs to a different portal than the one selected on the login page. */
  static login(email: string, password: string, expectedRole?: UserRole): User | 'role-mismatch' | null {
    const all = this.getAllUsers();
    const wanted = email.trim().toLowerCase();
    const user = all.find(u => u.email.toLowerCase() === wanted);
    // Accounts always have a password; an empty one never matches.
    if (!user || !user.password || user.password !== password) return null;
    if (expectedRole && user.role !== expectedRole) return 'role-mismatch';
    this.saveUser(user);
    return user;
  }

  static register(data: { name: string; email: string; password: string; role: UserRole; careerGoal?: string }): User {
    const all = this.getAllUsers();
    const email = data.email.trim().toLowerCase();
    if (all.some(u => u.email.toLowerCase() === email)) {
      throw new Error('An account with this email already exists. Please sign in instead.');
    }
    if (data.role === 'admin') {
      throw new Error('Administrator accounts cannot be self-registered.');
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name.trim(),
      email,
      password: data.password,
      role: data.role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      careerGoal: data.careerGoal || 'Full Stack Software Engineer',
      learningLevel: 'Beginner',
      streakCount: 1,
      xp: 100,
      learningPoints: 50,
      rank: all.length + 1,
      profileCompletion: 60,
      enrolledCourseIds: ['course-python', 'course-js-ts'],
      completedLessonIds: [],
      solvedProblemIds: [],
      earnedBadgeIds: [],
      certificates: [],
      weakTopics: [],
      interviewReadinessScore: 40,
      placementProgress: 20,
      dailyMissions: [
        { id: 'm-1', title: 'Complete your first lesson', targetCount: 1, currentCount: 0, xpReward: 50, category: 'lesson', isCompleted: false },
        { id: 'm-2', title: 'Solve 1 coding problem', targetCount: 1, currentCount: 0, xpReward: 75, category: 'coding', isCompleted: false },
        { id: 'm-3', title: 'Play 1 technical game', targetCount: 1, currentCount: 0, xpReward: 35, category: 'game', isCompleted: false },
        { id: 'm-4', title: 'Maintain your learning streak', targetCount: 1, currentCount: 1, xpReward: 25, category: 'streak', isCompleted: true }
      ],
      createdAt: new Date().toISOString()
    };

    all.push(newUser);
    this.saveAllUsers(all);
    this.saveUser(newUser);
    return newUser;
  }

  static addXP(amount: number, reason: string): User {
    const user = this.getUser();
    user.xp += amount;
    user.learningPoints += Math.floor(amount / 2);
    
    if (user.xp > 3000 && user.learningLevel === 'Intermediate') {
      user.learningLevel = 'Advanced';
    }
    
    this.saveUser(user);
    return user;
  }

  static completeLesson(lessonId: string, courseId: string): User {
    const user = this.getUser();
    if (!user.completedLessonIds.includes(lessonId)) {
      user.completedLessonIds.push(lessonId);
      user.xp += 40;
      user.learningPoints += 20;

      const mission = user.dailyMissions.find(m => m.category === 'lesson');
      if (mission && !mission.isCompleted) {
        mission.currentCount += 1;
        if (mission.currentCount >= mission.targetCount) {
          mission.isCompleted = true;
          user.xp += mission.xpReward;
        }
      }

      this.saveUser(user);
    }
    return user;
  }

  static recordProblemSolved(problemId: string, xpReward: number = 60): User {
    const user = this.getUser();
    if (!user.solvedProblemIds.includes(problemId)) {
      user.solvedProblemIds.push(problemId);
      user.xp += xpReward;
      user.learningPoints += 30;

      const mission = user.dailyMissions.find(m => m.category === 'coding');
      if (mission && !mission.isCompleted) {
        mission.currentCount += 1;
        if (mission.currentCount >= mission.targetCount) {
          mission.isCompleted = true;
          user.xp += mission.xpReward;
        }
      }

      this.saveUser(user);
    }
    return user;
  }

  static getSubmissions(): Submission[] {
    const raw = localStorage.getItem(SUBMISSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  static saveSubmission(sub: Submission): void {
    const list = this.getSubmissions();
    list.unshift(sub);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
  }

  static getMistakes(): MistakeEntry[] {
    const raw = localStorage.getItem(MISTAKES_KEY);
    return raw ? JSON.parse(raw) : [
      {
        id: 'mst-1',
        problemId: 'prob-1',
        problemTitle: 'Two Sum',
        date: '2026-11-10',
        language: 'python',
        errorType: 'Duplicate Elements',
        userMistake: 'Returning the same element index twice when target == nums[i] * 2.',
        correctionKey: 'Check seen[diff] != current_index or check presence before writing.'
      }
    ];
  }

  static addMistake(entry: MistakeEntry): void {
    const list = this.getMistakes();
    list.unshift(entry);
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(list));
  }

  static addCertificate(cert: Certificate): User {
    const user = this.getUser();
    if (!user.certificates.some(c => c.id === cert.id)) {
      user.certificates.unshift(cert);
      user.xp += 200;
      this.saveUser(user);
    }
    return user;
  }
}
