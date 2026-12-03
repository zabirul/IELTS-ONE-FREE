import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Mic,
  PenTool,
  Headphones,
  FileText,
  BarChart2,
  Calendar,
  Award,
  Menu,
  X,
  Target,
  Sparkles,
  ShieldCheck,
  Compass,
  LogOut,
  Settings,
  ArrowLeftRight,
} from 'lucide-react';
import { UserProfile, ThemeMode } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  user: UserProfile | null;
  theme?: ThemeMode;
  onThemeChange?: (theme: ThemeMode) => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onOpenOnboarding: () => void;
  onLogout: () => void;
  onOpenAccountSettings?: () => void;
  onSwitchAccount?: () => void;
  aiAvailable?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  user,
  onOpenAuth,
  onOpenOnboarding,
  onLogout,
  onOpenAccountSettings,
  onSwitchAccount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setUserDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    if (userDropdownOpen || mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userDropdownOpen, mobileMenuOpen]);

  // Close mobile drawer on resize to desktop (>= 1280px)
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1280 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const getUserInitials = (name?: string, email?: string) => {
    if (name && name.trim()) {
      const parts = name.trim().split(' ').filter(Boolean);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return 'U';
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Target },
    { id: 'speaking', label: 'Speaking', icon: Mic },
    { id: 'writing', label: 'Writing', icon: PenTool },
    { id: 'reading', label: 'Reading', icon: BookOpen },
    { id: 'listening', label: 'Listening', icon: Headphones },
    { id: 'mock-exam', label: 'Mock Exam', icon: FileText },
    { id: 'weakness-hunter', label: 'Weaknesses', icon: Sparkles },
    { id: 'vocabulary', label: 'Vocabulary', icon: Compass },
    { id: 'grammar', label: 'Grammar', icon: Award },
    { id: 'study-planner', label: 'Planner', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#101827]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#273B5C]/60 transition-colors">
      <div className="w-full max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          {/* Brand Logo (Left) */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => handleNavClick(user ? 'dashboard' : 'landing')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus:outline-none"
              aria-label="IELTS ONE Home"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-md shadow-[#477BFA]/20 group-hover:scale-105 transition-transform shrink-0 bg-[#101827] flex items-center justify-center p-1 border border-[#273B5C]/60">
                <img src="/logo.png" alt="IELTS ONE Logo" className="w-full h-full object-contain" />
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight whitespace-nowrap">
                    IELTS <span className="text-[#477BFA] dark:text-[#36C6D9]">ONE</span>
                  </span>
                  <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-[#477BFA]/10 text-[#477BFA] dark:bg-[#36C6D9]/15 dark:text-[#36C6D9] border border-[#477BFA]/20 dark:border-[#36C6D9]/30 whitespace-nowrap">
                    Free
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-[#A4B1C4] hidden 2xl:block leading-none whitespace-nowrap">
                  One Platform. Four Skills.
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links (Center, single horizontal row with all 11 items visible) */}
          {user ? (
            <nav className="hidden xl:flex items-center justify-center gap-0.5 xl:gap-1 2xl:gap-1.5 flex-1 min-w-0 px-1 flex-nowrap">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-1 xl:gap-1.5 px-2 xl:px-2.5 py-1.5 rounded-lg text-[11px] xl:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#477BFA] text-white shadow-xs'
                        : 'text-slate-600 dark:text-[#A4B1C4] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#17243A]'
                    }`}
                    title={item.label}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          ) : (
            <nav className="hidden md:flex items-center justify-center gap-6 text-xs font-semibold text-slate-600 dark:text-[#A4B1C4] flex-1 min-w-0 flex-nowrap">
              <button
                onClick={() => onNavigate('landing')}
                className={`hover:text-[#477BFA] cursor-pointer whitespace-nowrap transition-colors ${
                  currentView === 'landing' ? 'text-[#477BFA] dark:text-[#36C6D9]' : ''
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => onNavigate('features')}
                className={`hover:text-[#477BFA] cursor-pointer whitespace-nowrap transition-colors ${
                  currentView === 'features' ? 'text-[#477BFA] dark:text-[#36C6D9]' : ''
                }`}
              >
                Features
              </button>
              <button
                onClick={() => onNavigate('faq')}
                className={`hover:text-[#477BFA] cursor-pointer whitespace-nowrap transition-colors ${
                  currentView === 'faq' ? 'text-[#477BFA] dark:text-[#36C6D9]' : ''
                }`}
              >
                FAQ
              </button>
              <button
                onClick={() => onNavigate('about')}
                className={`hover:text-[#477BFA] cursor-pointer whitespace-nowrap transition-colors ${
                  currentView === 'about' ? 'text-[#477BFA] dark:text-[#36C6D9]' : ''
                }`}
              >
                About
              </button>
            </nav>
          )}

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Target Band Goal Indicator (for logged in users on wide desktop) */}
            {user && (
              <button
                onClick={onOpenOnboarding}
                title={`Target IELTS Score: Band ${user.targetBand}. Click to edit goals.`}
                className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] hover:border-[#477BFA] text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Target className="w-3.5 h-3.5 text-[#477BFA] shrink-0" />
                <span className="font-bold text-[#477BFA] dark:text-[#36C6D9]">Band {user.targetBand}</span>
              </button>
            )}

            {/* User Profile Dropdown Menu or Guest Sign In buttons */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  id="user-menu-button"
                  aria-expanded={userDropdownOpen}
                  aria-haspopup="true"
                  aria-label="User account menu"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-[#17243A] cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#477BFA] shrink-0"
                >
                  <div className="w-8 h-8 rounded-full ring-2 ring-[#477BFA]/40 overflow-hidden bg-gradient-to-tr from-[#477BFA] via-[#36C6D9] to-[#22C58B] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name || 'User'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{getUserInitials(user.name, user.email)}</span>
                    )}
                  </div>
                </button>

                {userDropdownOpen && (
                  <div
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="user-menu-button"
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-2xl py-2 z-50 animate-in fade-in focus:outline-none"
                  >
                    {/* User Profile Header Card */}
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-[#273B5C]/70">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full ring-2 ring-[#477BFA]/40 overflow-hidden bg-gradient-to-tr from-[#477BFA] via-[#36C6D9] to-[#22C58B] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span>{getUserInitials(user.name, user.email)}</span>
                          )}
                        </div>
                        <div className="overflow-hidden min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {user.name || 'IELTS Candidate'}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between text-[10px]">
                        <span className="font-bold px-2 py-0.5 rounded-md bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] uppercase">
                          {user.examType === 'general' ? 'General Training' : 'Academic'}
                        </span>
                        <span className="text-slate-500 dark:text-[#A4B1C4]">
                          Target: <strong className="text-slate-900 dark:text-white">Band {user.targetBand}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Menu Actions */}
                    <div className="py-1">
                      {/* Account Settings */}
                      <button
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          if (onOpenAccountSettings) {
                            onOpenAccountSettings();
                          } else {
                            onNavigate('settings');
                          }
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-[#F4F7FC] hover:bg-slate-50 dark:hover:bg-[#1C2B45] flex items-center gap-2.5 cursor-pointer transition-colors"
                      >
                        <Settings className="w-3.5 h-3.5 text-[#36C6D9]" />
                        <span>Account Settings</span>
                      </button>

                      {/* Switch Account */}
                      <button
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          if (onSwitchAccount) {
                            onSwitchAccount();
                          }
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-[#F4F7FC] hover:bg-slate-50 dark:hover:bg-[#1C2B45] flex items-center gap-2.5 cursor-pointer transition-colors"
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5 text-[#477BFA]" />
                        <span>Switch Account</span>
                      </button>

                      {/* Edit Study Goals */}
                      <button
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onOpenOnboarding();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-[#F4F7FC] hover:bg-slate-50 dark:hover:bg-[#1C2B45] flex items-center gap-2.5 cursor-pointer transition-colors"
                      >
                        <Target className="w-3.5 h-3.5 text-[#22C58B]" />
                        <span>Edit Goals & Target Band</span>
                      </button>

                      {/* System & Database Status */}
                      <button
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate('admin');
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-[#F4F7FC] hover:bg-slate-50 dark:hover:bg-[#1C2B45] flex items-center gap-2.5 cursor-pointer transition-colors"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                        <span>System & Database Status</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 dark:border-[#273B5C]/60 my-1" />

                    {/* Sign Out */}
                    <div className="px-1">
                      <button
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg flex items-center gap-2.5 cursor-pointer transition-colors font-medium"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#477BFA] cursor-pointer transition-colors whitespace-nowrap"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-xs cursor-pointer transition-colors whitespace-nowrap"
                >
                  Register Free
                </button>
              </div>
            )}

            {/* Mobile / Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`${
                user ? 'xl:hidden' : 'md:hidden'
              } p-2 rounded-xl text-slate-600 dark:text-[#A4B1C4] hover:bg-slate-100 dark:hover:bg-[#17243A] cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#477BFA] shrink-0`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`${
            user ? 'xl:hidden' : 'md:hidden'
          } border-t border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto overflow-x-hidden`}
        >
          {user ? (
            <>
              {/* User Profile Summary Card */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C]/70">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full ring-2 ring-[#477BFA]/40 overflow-hidden bg-gradient-to-tr from-[#477BFA] via-[#36C6D9] to-[#22C58B] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name || 'User'} className="w-full h-full object-cover" />
                      ) : (
                        <span>{getUserInitials(user.name, user.email)}</span>
                      )}
                    </div>
                    <div className="overflow-hidden min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] truncate">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9]">
                      Band {user.targetBand}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/60 dark:border-[#273B5C]/50">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onOpenAccountSettings) onOpenAccountSettings();
                      else onNavigate('settings');
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white dark:bg-[#101827] text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#273B5C] hover:border-[#477BFA] transition-colors"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#36C6D9]" />
                    <span>Settings</span>
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onSwitchAccount) onSwitchAccount();
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white dark:bg-[#101827] text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#273B5C] hover:border-[#477BFA] transition-colors"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 text-[#477BFA]" />
                    <span>Switch</span>
                  </button>
                </div>
              </div>

              {/* Navigation Grid (touch-friendly, min 44px height per item) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center gap-2 p-3 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer min-h-[44px] ${
                        isActive
                          ? 'bg-[#477BFA] text-white shadow-xs'
                          : 'text-slate-700 dark:text-[#A4B1C4] bg-slate-50/70 dark:bg-[#17243A]/60 hover:bg-slate-100 dark:hover:bg-[#17243A] border border-slate-200/60 dark:border-[#273B5C]/40'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sign Out Button */}
              <div className="pt-2 border-t border-slate-100 dark:border-[#273B5C]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full py-2.5 text-xs font-bold text-red-500 rounded-xl bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/40 flex items-center justify-center gap-2 min-h-[44px] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-3 py-1">
              <div className="space-y-1">
                <button
                  onClick={() => handleNavClick('landing')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold min-h-[44px] flex items-center transition-colors cursor-pointer ${
                    currentView === 'landing'
                      ? 'bg-[#477BFA] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17243A]'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => handleNavClick('features')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold min-h-[44px] flex items-center transition-colors cursor-pointer ${
                    currentView === 'features'
                      ? 'bg-[#477BFA] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17243A]'
                  }`}
                >
                  Features
                </button>
                <button
                  onClick={() => handleNavClick('faq')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold min-h-[44px] flex items-center transition-colors cursor-pointer ${
                    currentView === 'faq'
                      ? 'bg-[#477BFA] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17243A]'
                  }`}
                >
                  FAQ
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold min-h-[44px] flex items-center transition-colors cursor-pointer ${
                    currentView === 'about'
                      ? 'bg-[#477BFA] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17243A]'
                  }`}
                >
                  About
                </button>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#273B5C]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('login');
                  }}
                  className="w-full py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-[#273B5C] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#17243A] min-h-[44px] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('register');
                  }}
                  className="w-full py-2.5 text-xs font-bold rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white min-h-[44px] shadow-sm transition-colors cursor-pointer"
                >
                  Register Free
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
