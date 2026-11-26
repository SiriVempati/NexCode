import React, { createContext, useContext, useState } from 'react';
import { User, UserRole, Certificate } from '../types';
import { StorageService, PREDEFINED_USERS } from '../services/storageService';
import confetti from 'canvas-confetti';

export interface AuthResult {
  ok: boolean;
  user?: User;
  error?: string;
}

interface AuthContextType {
  /** The signed-in user. Only meaningful when isAuthenticated is true (the login page blocks everything else). */
  user: User;
  isAuthenticated: boolean;
  allUsers: User[];
  login: (email: string, password: string, expectedRole?: UserRole) => AuthResult;
  register: (data: { name: string; email: string; password: string; role: UserRole; careerGoal?: string }) => AuthResult;
  logout: () => void;
  updateCareerGoal: (goal: string) => void;
  completeLesson: (lessonId: string, courseId: string) => void;
  solveProblem: (problemId: string, xp?: number) => void;
  addXP: (amount: number, reason: string) => void;
  awardCertificate: (cert: Certificate) => void;
  celebrate: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Nobody is signed in until they pass the login page. There is no default account any more.
  const [sessionUser, setSessionUser] = useState<User | null>(() => StorageService.getSessionUser());
  const user: User = sessionUser ?? PREDEFINED_USERS[0];
  const setUser = (u: User) => setSessionUser(u);

  const celebrate = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }
  };

  const login = (email: string, password: string, expectedRole?: UserRole): AuthResult => {
    if (!email.trim() || !password) {
      return { ok: false, error: 'Enter your email and password.' };
    }
    const loggedIn = StorageService.login(email, password, expectedRole);
    if (loggedIn === 'role-mismatch') {
      return { ok: false, error: `This account is not a ${expectedRole} account. Pick the portal that matches your account.` };
    }
    if (!loggedIn) {
      return { ok: false, error: 'Incorrect email or password.' };
    }
    setUser(loggedIn);
    celebrate();
    return { ok: true, user: loggedIn };
  };

  const register = (data: { name: string; email: string; password: string; role: UserRole; careerGoal?: string }): AuthResult => {
    try {
      const newUser = StorageService.register(data);
      setUser(newUser);
      celebrate();
      return { ok: true, user: newUser };
    } catch (e: any) {
      return { ok: false, error: e?.message || 'Could not create the account.' };
    }
  };

  const logout = () => {
    StorageService.clearSession();
    setSessionUser(null);
  };

  const updateCareerGoal = (goal: string) => {
    setSessionUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, careerGoal: goal };
      StorageService.saveUser(updated);
      return updated;
    });
  };

  const completeLesson = (lessonId: string, courseId: string) => {
    const updated = StorageService.completeLesson(lessonId, courseId);
    setUser({ ...updated });
    celebrate();
  };

  const solveProblem = (problemId: string, xp: number = 60) => {
    const updated = StorageService.recordProblemSolved(problemId, xp);
    setUser({ ...updated });
    celebrate();
  };

  const addXP = (amount: number, reason: string) => {
    const updated = StorageService.addXP(amount, reason);
    setUser({ ...updated });
  };

  const awardCertificate = (cert: Certificate) => {
    const updated = StorageService.addCertificate(cert);
    setUser({ ...updated });
    celebrate();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: sessionUser !== null,
        allUsers: PREDEFINED_USERS,
        login,
        register,
        logout,
        updateCareerGoal,
        completeLesson,
        solveProblem,
        addXP,
        awardCertificate,
        celebrate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
