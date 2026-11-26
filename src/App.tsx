import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/common/Sidebar';
import { Navbar } from './components/common/Navbar';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { LearningAcademy } from './components/academy/LearningAcademy';
import { CodingArena } from './components/arena/CodingArena';
import { TechnicalGames } from './components/games/TechnicalGames';
import { PlacementHub } from './components/placement/PlacementHub';
import { MockInterview } from './components/interview/MockInterview'; // Renamed Mock Interview
import { ProjectStudio } from './components/projects/ProjectStudio';
import { CareerCenter } from './components/career/CareerCenter';
import { CertificatesView } from './components/certificates/CertificatesView';
import { CommunityHub } from './components/community/CommunityHub';
import { RecruiterPortal } from './components/dashboard/RecruiterPortal';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { PublicVerify } from './components/certificates/PublicVerify';
import { AIAssistantModal } from './components/ai/AIAssistantModal';
import { LoginPage } from './components/auth/LoginPage';
import { canAccess, landingView } from './services/access';

const MainLayout: React.FC = () => {
  const { currentView } = useApp();
  const { user, isAuthenticated } = useAuth();

  // Nothing but the login page is reachable until someone signs in.
  if (!isAuthenticated) return <LoginPage />;

  // Role guard: a recruiter cannot open the admin panel, a student cannot open either portal, and so on.
  const activeView = canAccess(user.role, currentView) ? currentView : landingView(user.role);

  const renderCurrentView = () => {
    switch (activeView) {
      case 'dashboard':
        return <StudentDashboard />;
      case 'academy':
        return <LearningAcademy />;
      case 'arena':
        return <CodingArena />;
      case 'games':
        return <TechnicalGames />;
      case 'placement':
        return <PlacementHub />;
      case 'interview':
        return <MockInterview />;
      case 'projects':
        return <ProjectStudio />;
      case 'career':
        return <CareerCenter />;
      case 'certificates':
        return <CertificatesView />;
      case 'community':
        return <CommunityHub />;
      case 'recruiter':
        return <RecruiterPortal />;
      case 'admin':
        return <AdminDashboard />;
      case 'public-verify':
        return <PublicVerify />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {renderCurrentView()}
        </main>
      </div>
      <AIAssistantModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <MainLayout />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
