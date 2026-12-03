import {
  UserProfile,
  ThemeMode,
  WritingEvaluation,
  SpeakingEvaluation,
  MockExamSession,
  StudyTask,
  VocabularyWord,
  WeaknessItem,
} from '../types';

const STORAGE_KEYS = {
  THEME: 'ielts_one_theme',
  USER_PROFILE: 'ielts_one_user_profile',
  DRAFT_PREFIX: 'ielts_draft_',
  READING_ATTEMPTS: 'ielts_reading_attempts',
  LISTENING_ATTEMPTS: 'ielts_listening_attempts',
  WRITING_SUBMISSIONS: 'ielts_writing_submissions',
  SPEAKING_SUBMISSIONS: 'ielts_speaking_submissions',
  MOCK_EXAMS: 'ielts_mock_exams',
  STUDY_TASKS: 'ielts_study_tasks',
  SAVED_WORDS: 'ielts_saved_words',
  WEAKNESSES: 'ielts_weaknesses',
};

const DEFAULT_PROFILE: UserProfile = {
  id: '',
  name: 'IELTS Student',
  email: '',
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
  onboarded: false,
  createdAt: new Date().toISOString(),
};

export const StorageService = {
  getTheme(): ThemeMode {
    try {
      const theme = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode;
      if (theme && ['dark', 'light', 'system'].includes(theme)) return theme;
    } catch (e) {}
    return 'dark'; // Default to deep navy theme
  },

  setTheme(theme: ThemeMode): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    this.applyTheme(theme);
  },

  applyTheme(theme: ThemeMode): void {
    const root = document.documentElement;
    if (theme === 'system') {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) root.classList.add('dark');
      else root.classList.remove('dark');
    } else if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  },

  getUserProfile(): UserProfile {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return DEFAULT_PROFILE;
  },

  saveUserProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (e) {}
  },

  getReadingAttempts(): any[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.READING_ATTEMPTS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveReadingAttempt(attempt: any): void {
    try {
      const curr = this.getReadingAttempts();
      const updated = [attempt, ...curr].slice(0, 50);
      localStorage.setItem(STORAGE_KEYS.READING_ATTEMPTS, JSON.stringify(updated));
    } catch (e) {}
  },

  getListeningAttempts(): any[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LISTENING_ATTEMPTS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveListeningAttempt(attempt: any): void {
    try {
      const curr = this.getListeningAttempts();
      const updated = [attempt, ...curr].slice(0, 50);
      localStorage.setItem(STORAGE_KEYS.LISTENING_ATTEMPTS, JSON.stringify(updated));
    } catch (e) {}
  },

  getWritingSubmissions(): WritingEvaluation[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.WRITING_SUBMISSIONS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveWritingSubmission(submission: WritingEvaluation): void {
    try {
      const curr = this.getWritingSubmissions();
      const updated = [submission, ...curr].slice(0, 50);
      localStorage.setItem(STORAGE_KEYS.WRITING_SUBMISSIONS, JSON.stringify(updated));
    } catch (e) {}
  },

  getSpeakingSubmissions(): SpeakingEvaluation[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SPEAKING_SUBMISSIONS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveSpeakingSubmission(submission: SpeakingEvaluation): void {
    try {
      const curr = this.getSpeakingSubmissions();
      const updated = [submission, ...curr].slice(0, 50);
      localStorage.setItem(STORAGE_KEYS.SPEAKING_SUBMISSIONS, JSON.stringify(updated));
    } catch (e) {}
  },

  getMockExams(): MockExamSession[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MOCK_EXAMS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveMockExam(exam: MockExamSession): void {
    try {
      const curr = this.getMockExams();
      const exists = curr.findIndex((e) => e.id === exam.id);
      let updated: MockExamSession[];
      if (exists >= 0) {
        updated = [...curr];
        updated[exists] = exam;
      } else {
        updated = [exam, ...curr];
      }
      localStorage.setItem(STORAGE_KEYS.MOCK_EXAMS, JSON.stringify(updated));
    } catch (e) {}
  },

  getStudyTasks(): StudyTask[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STUDY_TASKS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveStudyTasks(tasks: StudyTask[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDY_TASKS, JSON.stringify(tasks));
    } catch (e) {}
  },

  toggleTaskCompleted(id: string): StudyTask[] {
    const tasks = this.getStudyTasks();
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    this.saveStudyTasks(updated);
    return updated;
  },

  getSavedWords(): VocabularyWord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SAVED_WORDS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveWord(word: VocabularyWord): void {
    try {
      const curr = this.getSavedWords();
      if (!curr.some((w) => w.id === word.id)) {
        localStorage.setItem(STORAGE_KEYS.SAVED_WORDS, JSON.stringify([word, ...curr]));
      }
    } catch (e) {}
  },

  removeSavedWord(id: string): void {
    try {
      const curr = this.getSavedWords();
      localStorage.setItem(STORAGE_KEYS.SAVED_WORDS, JSON.stringify(curr.filter((w) => w.id !== id)));
    } catch (e) {}
  },

  getWeaknesses(): WeaknessItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.WEAKNESSES);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveWeaknesses(items: WeaknessItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.WEAKNESSES, JSON.stringify(items));
    } catch (e) {}
  },

  // Temporary draft recovery for writing
  saveDraft(key: string, content: string): void {
    localStorage.setItem(STORAGE_KEYS.DRAFT_PREFIX + key, content);
  },

  getDraft(key: string): string {
    return localStorage.getItem(STORAGE_KEYS.DRAFT_PREFIX + key) || '';
  },

  clearDraft(key: string): void {
    localStorage.removeItem(STORAGE_KEYS.DRAFT_PREFIX + key);
  },

  clearUserData(): void {
    const keysToRemove = [
      STORAGE_KEYS.USER_PROFILE,
      STORAGE_KEYS.READING_ATTEMPTS,
      STORAGE_KEYS.LISTENING_ATTEMPTS,
      STORAGE_KEYS.WRITING_SUBMISSIONS,
      STORAGE_KEYS.SPEAKING_SUBMISSIONS,
      STORAGE_KEYS.MOCK_EXAMS,
      STORAGE_KEYS.STUDY_TASKS,
      STORAGE_KEYS.SAVED_WORDS,
      STORAGE_KEYS.WEAKNESSES,
    ];
    keysToRemove.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    });
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(STORAGE_KEYS.DRAFT_PREFIX)) {
          localStorage.removeItem(k);
        }
      });
    } catch (e) {}
  },

  resetAllData(): void {
    const theme = this.getTheme();
    localStorage.clear();
    this.setTheme(theme);
  },

  clearAll(): void {
    this.resetAllData();
  },
};
