import React, { useState, useEffect } from 'react';
import { UserProfile, ThemeMode } from './types';
import { StorageService } from './services/storage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SignOutConfirmModal } from './components/SignOutConfirmModal';
import { AccountSettingsModal } from './components/AccountSettingsModal';
import { LandingView } from './views/LandingView';
import { DashboardView } from './views/DashboardView';
import { SpeakingView } from './views/SpeakingView';
import { WritingView } from './views/WritingView';
import { ReadingView } from './views/ReadingView';
import { ListeningView } from './views/ListeningView';
import { MockExamView } from './views/MockExamView';
import { WeaknessHunterView } from './views/WeaknessHunterView';
import { VocabularyView } from './views/VocabularyView';
import { GrammarView } from './views/GrammarView';
import { StudyPlannerView } from './views/StudyPlannerView';
import { AnalyticsView } from './views/AnalyticsView';
import { SettingsView } from './views/SettingsView';
import { AdminView } from './views/AdminView';
import { PublicInfoView } from './views/PublicInfoView';
import { Loader2 } from 'lucide-react';
import { auth } from './lib/firebase';

function AppContent() {
  const { currentUser, userProfile, loading: authLoading, logout, refreshProfile } = useAuth();
  const [theme, setTheme] = useState<ThemeMode>(StorageService.getTheme());
  const [currentView, setCurrentView] = useState<string>('landing');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(false);

  // Apply initial theme
  useEffect(() => {
    StorageService.applyTheme(theme);
  }, [theme]);

  // Check health and AI availability
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.aiAvailable) {
          setAiAvailable(true);
        }
      })
      .catch(() => {});
  }, []);

  // When user logs in, if they haven't completed onboarding, show onboarding modal
  useEffect(() => {
    if (currentUser && userProfile && !userProfile.onboarded) {
      setOnboardingOpen(true);
    }
  }, [currentUser, userProfile]);

  const handleThemeChange = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    StorageService.setTheme(newTheme);
  };

  const isProtectedView = (viewId: string) => {
    const publicViews = ['landing', 'about', 'features', 'faq', 'privacy', 'terms'];
    return !publicViews.includes(viewId);
  };

  const handleNavigate = (viewId: string) => {
    if (isProtectedView(viewId) && !currentUser && !auth.currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-redirect from protected views ONLY when truly unauthenticated
  useEffect(() => {
    if (!authLoading && !currentUser && !auth.currentUser && isProtectedView(currentView)) {
      setCurrentView('landing');
    }
  }, [currentUser, authLoading, currentView]);

  // Dynamic SEO & Privacy Management: index public pages, noindex private user dashboards
  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');

    if (isProtectedView(currentView)) {
      // Keep authenticated dashboards, personal progress, and private submissions out of search results
      if (robotsMeta) {
        robotsMeta.setAttribute('content', 'noindex, nofollow');
      }
    } else {
      // Allow search engines to index public informational pages
      if (robotsMeta) {
        robotsMeta.setAttribute('content', 'index, follow');
      }
    }

    // Dynamic semantic page titles
    const titles: Record<string, string> = {
      landing: 'IELTS ONE — AI-Powered IELTS Preparation Platform',
      features: 'Features — IELTS ONE',
      faq: 'FAQ — IELTS ONE',
      about: 'About — IELTS ONE',
      privacy: 'Privacy Policy — IELTS ONE',
      terms: 'Terms of Service — IELTS ONE',
      dashboard: 'Dashboard — IELTS ONE',
      speaking: 'AI Speaking Examiner — IELTS ONE',
      writing: 'AI Writing Evaluator — IELTS ONE',
      reading: 'Reading Practice Tests — IELTS ONE',
      listening: 'Listening Practice — IELTS ONE',
      'mock-exam': 'Full Mock Examination — IELTS ONE',
      'weakness-hunter': 'AI Weakness Diagnostic — IELTS ONE',
      vocabulary: 'Topic Vocabulary Master — IELTS ONE',
      grammar: 'Grammar Accuracy Center — IELTS ONE',
      'study-planner': 'Study Planner — IELTS ONE',
      analytics: 'Performance Analytics — IELTS ONE',
      settings: 'Account Settings — IELTS ONE',
      admin: 'System Health & Inventory — IELTS ONE',
    };

    document.title = titles[currentView] || 'IELTS ONE — AI-Powered IELTS Preparation Platform';
  }, [currentView, currentUser]);

  const handleStartFree = () => {
    if (!currentUser) {
      setAuthMode('register');
      setAuthModalOpen(true);
    } else if (userProfile && !userProfile.onboarded) {
      setOnboardingOpen(true);
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleConfirmSignOut = async () => {
    try {
      await logout();
      StorageService.clearUserData();
      setCurrentView('landing');
    } catch (e) {
      console.error('Logout error:', e);
      throw e;
    }
  };

  const handleSwitchAccount = async () => {
    try {
      await logout();
      StorageService.clearUserData();
      setCurrentView('landing');
      setAuthMode('login');
      setAuthModalOpen(true);
    } catch (e) {
      console.error('Switch account error:', e);
    }
  };

  const handleOnboardingComplete = async () => {
    await refreshProfile();
    setCurrentView('dashboard');
  };

  const handleOpenAuth = (mode?: 'login' | 'register') => {
    setAuthMode(mode || 'login');
    setAuthModalOpen(true);
  };

  // Fallback user object if not loaded yet
  const effectiveUser: UserProfile = userProfile || {
    id: currentUser?.uid || '',
    name: currentUser?.displayName || 'IELTS Candidate',
    email: currentUser?.email || '',
    examType: 'academic',
    targetBand: 7.5,
    targetSkills: {
      listening: 8.0,
      reading: 8.0,
      writing: 7.0,
      speaking: 7.5,
    },
    currentLevel: 'Intermediate (B2)',
    examDate: '',
    dailyStudyMinutes: 60,
    avatar: currentUser?.photoURL || '',
    onboarded: false,
    createdAt: new Date().toISOString(),
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#101827] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl p-1 bg-white/5 border border-[#273B5C]/80 shadow-lg shadow-[#477BFA]/20 flex items-center justify-center">
            <img src="/logo.png" alt="IELTS ONE Logo" className="w-full h-full object-contain" />
          </div>
          <Loader2 className="w-5 h-5 animate-spin text-[#477BFA]" />
          <p className="text-xs font-semibold text-slate-300">Initializing IELTS ONE...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#101827] text-slate-900 dark:text-[#F4F7FC] transition-colors duration-200">
      {/* Top Global Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        user={currentUser ? effectiveUser : null}
        theme={theme}
        onThemeChange={handleThemeChange}
        onOpenAuth={handleOpenAuth}
        onOpenOnboarding={() => setOnboardingOpen(true)}
        onLogout={() => setSignOutConfirmOpen(true)}
        onOpenAccountSettings={() => setAccountSettingsOpen(true)}
        onSwitchAccount={handleSwitchAccount}
        aiAvailable={aiAvailable}
      />

      {/* Primary View Routing */}
      <main className="w-full">
        {currentView === 'landing' && (
          <LandingView
            onStartFree={handleStartFree}
            onExploreFeatures={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
            theme={theme}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            user={effectiveUser}
            onNavigate={handleNavigate}
            onOpenOnboarding={() => setOnboardingOpen(true)}
            onOpenAccountSettings={() => setAccountSettingsOpen(true)}
          />
        )}

        {currentView === 'speaking' && <SpeakingView />}

        {currentView === 'writing' && <WritingView />}

        {currentView === 'reading' && <ReadingView />}

        {currentView === 'listening' && <ListeningView />}

        {currentView === 'mock-exam' && <MockExamView />}

        {currentView === 'weakness-hunter' && (
          <WeaknessHunterView onNavigate={handleNavigate} />
        )}

        {currentView === 'vocabulary' && <VocabularyView />}

        {currentView === 'grammar' && <GrammarView />}

        {currentView === 'study-planner' && <StudyPlannerView />}

        {currentView === 'analytics' && <AnalyticsView user={effectiveUser} />}

        {currentView === 'settings' && (
          <SettingsView
            user={effectiveUser}
            theme={theme}
            onThemeChange={handleThemeChange}
            onUpdateUser={() => refreshProfile()}
          />
        )}

        {currentView === 'admin' && <AdminView />}

        {['about', 'features', 'faq', 'privacy', 'terms'].includes(currentView) && (
          <PublicInfoView
            page={currentView as any}
            onBack={() => handleNavigate('landing')}
          />
        )}
      </main>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onSuccess={(isNewUser) => {
          refreshProfile().finally(() => {
            if (isNewUser) {
              setOnboardingOpen(true);
            }
            setCurrentView('dashboard');
          });
        }}
      />

      {/* Onboarding Wizard Modal */}
      {currentUser && (
        <OnboardingModal
          isOpen={onboardingOpen}
          onClose={() => setOnboardingOpen(false)}
          currentUser={effectiveUser}
          onComplete={handleOnboardingComplete}
        />
      )}

      {/* Account Settings Modal */}
      {currentUser && (
        <AccountSettingsModal
          isOpen={accountSettingsOpen}
          onClose={() => setAccountSettingsOpen(false)}
          currentUser={currentUser}
          userProfile={userProfile}
          onProfileUpdated={refreshProfile}
          onOpenGoals={() => setOnboardingOpen(true)}
        />
      )}

      {/* Sign Out Confirmation Modal */}
      <SignOutConfirmModal
        isOpen={signOutConfirmOpen}
        onClose={() => setSignOutConfirmOpen(false)}
        onConfirm={handleConfirmSignOut}
        userEmail={currentUser?.email}
        userName={userProfile?.name || currentUser?.displayName}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
