import React, { createContext, useContext, useState } from 'react';

export type NavView = 
  | 'dashboard'
  | 'academy'
  | 'arena'
  | 'games'
  | 'placement'
  | 'interview'
  | 'projects'
  | 'career'
  | 'certificates'
  | 'community'
  | 'recruiter'
  | 'admin'
  | 'public-verify';

interface AppContextType {
  currentView: NavView;
  setCurrentView: (view: NavView) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
  selectedProblemId: string | null;
  setSelectedProblemId: (id: string | null) => void;
  selectedCompanyId: string | null;
  setSelectedCompanyId: (id: string | null) => void;
  isAIAssistantOpen: boolean;
  setIsAIAssistantOpen: (open: boolean) => void;
  aiAssistantTab: 'tutor' | 'debug' | 'review' | 'planner' | 'gap';
  setAiAssistantTab: (tab: 'tutor' | 'debug' | 'review' | 'planner' | 'gap') => void;
  publicVerifyCertId: string | null;
  setPublicVerifyCertId: (certId: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<NavView>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [aiAssistantTab, setAiAssistantTab] = useState<'tutor' | 'debug' | 'review' | 'planner' | 'gap'>('tutor');
  const [publicVerifyCertId, setPublicVerifyCertId] = useState<string | null>(null);

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        searchQuery,
        setSearchQuery,
        selectedCourseId,
        setSelectedCourseId,
        selectedProblemId,
        setSelectedProblemId,
        selectedCompanyId,
        setSelectedCompanyId,
        isAIAssistantOpen,
        setIsAIAssistantOpen,
        aiAssistantTab,
        setAiAssistantTab,
        publicVerifyCertId,
        setPublicVerifyCertId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
};
