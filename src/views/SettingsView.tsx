import React, { useState } from 'react';
import {
  User,
  Target,
  Sun,
  Moon,
  Laptop,
  Save,
  RotateCcw,
  CheckCircle2,
  Shield,
  Download,
} from 'lucide-react';
import { UserProfile, ThemeMode, ExamType } from '../types';
import { StorageService } from '../services/storage';
import { UserService } from '../services/userService';

interface SettingsViewProps {
  user: UserProfile;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onUpdateUser: (user: UserProfile) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  theme,
  onThemeChange,
  onUpdateUser,
}) => {
  const [name, setName] = useState(user.name);
  const [examType, setExamType] = useState<ExamType>(user.examType);
  const [targetBand, setTargetBand] = useState<number>(user.targetBand);
  const [examDate, setExamDate] = useState(user.examDate || '');
  const [dailyMinutes, setDailyMinutes] = useState(user.dailyStudyMinutes);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...user,
      name,
      examType,
      targetBand,
      examDate,
      dailyStudyMinutes: dailyMinutes,
    };
    StorageService.saveUserProfile(updated);
    if (user.id) {
      await UserService.updateUserProfile(user.id, updated).catch((err) => {
        console.warn('Firestore profile update warning:', err);
      });
    }
    onUpdateUser(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportData = () => {
    const data = {
      profile: StorageService.getUserProfile(),
      readingAttempts: StorageService.getReadingAttempts(),
      listeningAttempts: StorageService.getListeningAttempts(),
      writingSubmissions: StorageService.getWritingSubmissions(),
      speakingSubmissions: StorageService.getSpeakingSubmissions(),
      mockExams: StorageService.getMockExams(),
      tasks: StorageService.getStudyTasks(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts_one_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all test records and preferences? This action cannot be undone.')) {
      StorageService.resetAllData();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      <div className="pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Account Settings & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
          Update your target band score, examination date, theme preference, and data controls.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Your settings have been saved successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Info */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-4 h-4 text-[#477BFA]" />
            Personal Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={user.email}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-slate-50 dark:bg-[#101827] text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* IELTS Examination Preferences */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-[#36C6D9]" />
            IELTS Preparation Track
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Examination Track
              </label>
              <select
                value={examType}
                onChange={(e) => setExamType(e.target.value as ExamType)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              >
                <option value="academic">IELTS Academic</option>
                <option value="general">IELTS General Training</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Target Overall Band
              </label>
              <select
                value={targetBand}
                onChange={(e) => setTargetBand(parseFloat(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              >
                {[5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0].map((b) => (
                  <option key={b} value={b}>Band {b.toFixed(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Official Examination Date (Optional)
              </label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Daily Study Time (Minutes)
              </label>
              <input
                type="number"
                min="15"
                max="180"
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
            </div>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-[#F5A623]" />
            Appearance & Interface Theme
          </h3>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                theme === 'dark' ? 'border-[#36C6D9] bg-[#101827] text-[#36C6D9]' : 'border-slate-200 dark:border-[#273B5C]'
              }`}
            >
              <Moon className="w-5 h-5" />
              <span>Deep Navy (Dark)</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                theme === 'light' ? 'border-[#477BFA] bg-slate-100 text-[#477BFA]' : 'border-slate-200 dark:border-[#273B5C]'
              }`}
            >
              <Sun className="w-5 h-5" />
              <span>Clean Slate (Light)</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('system')}
              className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                theme === 'system' ? 'border-[#22C58B] bg-slate-100 dark:bg-[#101827] text-[#22C58B]' : 'border-slate-200 dark:border-[#273B5C]'
              }`}
            >
              <Laptop className="w-5 h-5" />
              <span>System Default</span>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportData}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#273B5C] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#101827] flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#477BFA]" />
              <span>Export Test History JSON</span>
            </button>

            <button
              type="button"
              onClick={handleResetData}
              className="px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Records</span>
            </button>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-md shadow-[#477BFA]/25 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
