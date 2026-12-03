import React, { useState, useEffect } from 'react';
import {
  Target,
  Clock,
  Calendar,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
  BookMarked,
  Award,
  Loader2,
} from 'lucide-react';
import { UserProfile, SkillType, StudyTask, MockExamSession } from '../types';
import { calculateOverallBand } from '../utils/ieltsScoring';
import { UserService } from '../services/userService';

interface DashboardViewProps {
  user: UserProfile;
  onNavigate: (view: string, payload?: any) => void;
  onOpenOnboarding: () => void;
  onOpenAccountSettings?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  onNavigate,
  onOpenOnboarding,
  onOpenAccountSettings,
}) => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [readingAttempts, setReadingAttempts] = useState<any[]>([]);
  const [listeningAttempts, setListeningAttempts] = useState<any[]>([]);
  const [writingSubs, setWritingSubs] = useState<any[]>([]);
  const [speakingSubs, setSpeakingSubs] = useState<any[]>([]);
  const [mockExams, setMockExams] = useState<MockExamSession[]>([]);
  const [progressOverview, setProgressOverview] = useState<any>(null);

  useEffect(() => {
    async function loadUserData() {
      if (!user?.id) return;
      setLoading(true);
      try {
        const [readings, listenings, writings, speakings, mocks, tasksData, prog] = await Promise.all([
          UserService.getReadingAttempts(user.id).catch(() => []),
          UserService.getListeningAttempts(user.id).catch(() => []),
          UserService.getWritingSubmissions(user.id).catch(() => []),
          UserService.getSpeakingSessions(user.id).catch(() => []),
          UserService.getMockExams(user.id).catch(() => []),
          UserService.getStudyTasks(user.id).catch(() => []),
          UserService.getUserProgress(user.id).catch(() => null),
        ]);

        setReadingAttempts(readings || []);
        setListeningAttempts(listenings || []);
        setWritingSubs(writings || []);
        setSpeakingSubs(speakings || []);
        setMockExams(mocks || []);
        setProgressOverview(prog);

        if (tasksData && tasksData.length > 0) {
          setTasks(tasksData);
        } else {
          // Initialize starter study tasks for this user
          const starterTasks: StudyTask[] = [
            { id: 'task-read-1', title: 'Complete Academic Reading Passage 1 diagnostic', skill: 'reading', day: 'Today', durationMinutes: 20, completed: false, priority: 'high' },
            { id: 'task-listen-1', title: 'Listen to Section 1 dialogue and note key facts', skill: 'listening', day: 'Today', durationMinutes: 15, completed: false, priority: 'medium' },
            { id: 'task-write-1', title: 'Practice Task 2 introduction paragraph structure', skill: 'writing', day: 'Tomorrow', durationMinutes: 25, completed: false, priority: 'high' },
            { id: 'task-spk-1', title: 'Speaking Part 1 introductory interview practice', skill: 'speaking', day: 'Tomorrow', durationMinutes: 15, completed: false, priority: 'medium' },
          ];
          setTasks(starterTasks);
          starterTasks.forEach((t) => UserService.saveStudyTask(user.id, t).catch(() => {}));
        }
      } catch (e) {
        console.error('Error fetching dashboard data from Firestore:', e);
      } finally {
        setLoading(false);
      }
    }

    loadUserData();
  }, [user?.id]);

  // Retrieve actual user bands (null if unassessed!)
  const latestListening = listeningAttempts.length > 0 ? listeningAttempts[0].band : null;
  const previousListening = listeningAttempts.length > 1 ? listeningAttempts[1].band : null;

  const latestReading = readingAttempts.length > 0 ? readingAttempts[0].band : null;
  const previousReading = readingAttempts.length > 1 ? readingAttempts[1].band : null;

  const latestWriting = writingSubs.length > 0 ? writingSubs[0].estimated_band : null;
  const previousWriting = writingSubs.length > 1 ? writingSubs[1].estimated_band : null;

  const latestSpeaking = speakingSubs.length > 0 ? speakingSubs[0].estimated_band : null;
  const previousSpeaking = speakingSubs.length > 1 ? speakingSubs[1].estimated_band : null;

  // Calculate official overall band only if all 4 skills have been assessed
  const overallBand = calculateOverallBand(latestListening, latestReading, latestWriting, latestSpeaking);
  const distance = overallBand !== null ? user.targetBand - overallBand : null;

  // Calculate exam countdown days
  let countdownDays: number | null = null;
  if (user.examDate) {
    const examTime = new Date(user.examDate).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((examTime - now) / (1000 * 60 * 60 * 24));
    countdownDays = diff > 0 ? diff : 0;
  }

  const handleToggleTask = async (id: string) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    const newCompleted = !target.completed;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: newCompleted } : t)));

    if (user?.id) {
      await UserService.toggleStudyTask(user.id, id, newCompleted).catch(() => {});
    }
  };

  const skillCards = [
    {
      skill: 'listening' as SkillType,
      title: 'Listening',
      icon: Headphones,
      latestBand: latestListening,
      previousBand: previousListening,
      completed: listeningAttempts.length,
      nextActivity: latestListening ? 'Section 4 Academic Monologue Practice' : 'Take Initial Listening Diagnostic',
      color: 'from-blue-500 to-indigo-600',
      tagColor: 'text-[#477BFA] bg-[#477BFA]/10',
    },
    {
      skill: 'reading' as SkillType,
      title: 'Reading',
      icon: BookOpen,
      latestBand: latestReading,
      previousBand: previousReading,
      completed: readingAttempts.length,
      nextActivity: latestReading ? 'Passage 2 Bilingual Mind & T/F/NG Focus' : 'Take Initial Reading Passage Test',
      color: 'from-cyan-500 to-teal-600',
      tagColor: 'text-[#36C6D9] bg-[#36C6D9]/10',
    },
    {
      skill: 'writing' as SkillType,
      title: 'Writing',
      icon: PenTool,
      latestBand: latestWriting,
      previousBand: previousWriting,
      completed: writingSubs.length,
      nextActivity: latestWriting ? 'Task 2 Essay: Clean Energy & Economy' : 'Write First Task 2 Diagnostic Essay',
      color: 'from-emerald-500 to-green-600',
      tagColor: 'text-[#22C58B] bg-[#22C58B]/10',
    },
    {
      skill: 'speaking' as SkillType,
      title: 'Speaking',
      icon: Mic,
      latestBand: latestSpeaking,
      previousBand: previousSpeaking,
      completed: speakingSubs.length,
      nextActivity: latestSpeaking ? 'Part 2 Cue Card: Environmental Initiative' : 'Start Part 1 Interview Simulation',
      color: 'from-amber-500 to-orange-600',
      tagColor: 'text-[#F5A623] bg-[#F5A623]/10',
    },
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-[#477BFA] animate-spin" />
        <p className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">
          Loading your personal IELTS dashboard from Firestore...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* 1. WELCOME & EXAM COUNTDOWN HERO */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#17243A] via-[#1C2B45] to-[#101827] border border-[#273B5C] p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenAccountSettings}
              title="Click to view Account Settings"
              className="w-14 h-14 rounded-2xl ring-2 ring-[#477BFA]/40 overflow-hidden bg-gradient-to-tr from-[#477BFA] via-[#36C6D9] to-[#22C58B] text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-lg cursor-pointer hover:scale-105 transition-transform"
            >
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user.name ? (
                  user.name.split(' ').map((n) => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
                ) : 'U'
              )}
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">
                  {user.examType === 'academic' ? 'IELTS Academic Track' : 'IELTS General Training Track'}
                </span>
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-medium">
                  {user.currentLevel || 'Intermediate (B2)'}
                </span>
                {onOpenAccountSettings && (
                  <button
                    type="button"
                    onClick={onOpenAccountSettings}
                    className="text-[10px] text-[#A4B1C4] hover:text-white underline cursor-pointer"
                  >
                    Manage Account
                  </button>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, <span className="text-[#477BFA]">{user.name || 'Candidate'}</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#A4B1C4] mt-1 max-w-xl">
                Target Band: <span className="text-white font-semibold">{user.targetBand.toFixed(1)}</span>. Dedicated daily practice is the proven path to achieving your required band.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {countdownDays !== null && (
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#101827]/80 border border-[#273B5C]">
                <Clock className="w-5 h-5 text-[#36C6D9]" />
                <div>
                  <span className="text-[10px] text-[#A4B1C4] block uppercase font-bold tracking-wider">Exam Countdown</span>
                  <span className="text-sm font-black text-white">{countdownDays} Days Remaining</span>
                </div>
              </div>
            )}

            <button
              onClick={() => onNavigate('reading')}
              className="px-5 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-md shadow-[#477BFA]/25 flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. OVERALL BAND & KEY METRICS SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Overall Band Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">Estimated Overall Band</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              Official Formula
            </span>
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#477BFA] dark:text-[#36C6D9]">
              {overallBand !== null ? `Band ${overallBand.toFixed(1)}` : 'Unassessed'}
            </span>
            {overallBand !== null && <span className="text-xs text-slate-400">/ 9.0</span>}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-[#A4B1C4]">
            {overallBand !== null ? (
              distance !== null && distance > 0 ? (
                <span><span className="font-bold text-[#F5A623]">{distance.toFixed(1)} band</span> away from Band {user.targetBand}</span>
              ) : (
                <span className="text-[#22C58B] font-bold">Target Band Achieved!</span>
              )
            ) : (
              'Complete all 4 skills to generate overall estimate'
            )}
          </div>
        </div>

        {/* Target Band Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">Target Band</span>
            <button onClick={onOpenOnboarding} className="text-[11px] text-[#477BFA] hover:underline cursor-pointer">
              Edit
            </button>
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">
              Band {user.targetBand.toFixed(1)}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-[#A4B1C4]">
            L:{user.targetSkills?.listening || 8} | R:{user.targetSkills?.reading || 8} | W:{user.targetSkills?.writing || 7} | S:{user.targetSkills?.speaking || 7.5}
          </div>
        </div>

        {/* Study Streak */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">Daily Study Streak</span>
            <Flame className="w-4 h-4 text-[#F5A623]" />
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#F5A623]">
              {progressOverview?.currentStreak || 0} {progressOverview?.currentStreak === 1 ? 'Day' : 'Days'}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-[#A4B1C4]">
            Target: {user.dailyStudyMinutes} mins daily practice
          </div>
        </div>

        {/* Full Mock Exams */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">Completed Mock Exams</span>
            <Award className="w-4 h-4 text-[#22C58B]" />
          </div>
          <div className="my-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#22C58B]">
              {mockExams.length}
            </span>
            <span className="text-xs text-slate-400">Tests</span>
          </div>
          <button
            onClick={() => onNavigate('mock-exam')}
            className="text-[11px] text-[#477BFA] hover:underline text-left cursor-pointer font-medium"
          >
            Start New Full Mock Exam →
          </button>
        </div>
      </div>

      {/* 3. FOUR SKILL CARDS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-[#477BFA]" />
            Four Skills Performance Overview
          </h2>
          <span className="text-xs text-slate-500 dark:text-[#A4B1C4]">
            Official IELTS 0.5 Band Increments
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCards.map((sc) => {
            const Icon = sc.icon;
            return (
              <div
                key={sc.skill}
                className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs hover:border-[#477BFA] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-slate-100 dark:bg-[#101827]">
                        <Icon className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                      </div>
                      <span className="font-bold text-sm text-slate-900 dark:text-white">{sc.title}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sc.tagColor}`}>
                      {sc.completed} {sc.completed === 1 ? 'drill' : 'drills'}
                    </span>
                  </div>

                  <div className="my-3 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">Latest Estimated</span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {sc.latestBand !== null ? `Band ${sc.latestBand.toFixed(1)}` : 'Unassessed'}
                      </span>
                    </div>
                    {sc.previousBand !== null && (
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">Previous</span>
                        <span className="text-xs font-semibold text-slate-500">
                          Band {sc.previousBand.toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-100 dark:border-[#273B5C]/60 text-[11px] text-slate-600 dark:text-[#A4B1C4]">
                    <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-0.5">Recommended Next:</span>
                    <p className="line-clamp-2">{sc.nextActivity}</p>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate(sc.skill)}
                  className="mt-4 w-full py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#101827] hover:bg-[#477BFA] hover:text-white dark:hover:bg-[#477BFA] text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Practice {sc.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. TODAY'S TASKS & WEAKNESS ALERTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Study Tasks */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#477BFA]" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Your Study Tasks</h3>
            </div>
            <button
              onClick={() => onNavigate('study-planner')}
              className="text-xs text-[#477BFA] hover:underline cursor-pointer font-medium"
            >
              Open Full Planner →
            </button>
          </div>

          <div className="space-y-2.5">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                onClick={() => handleToggleTask(task.id)}
                className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  task.completed
                    ? 'bg-slate-50 dark:bg-[#101827]/40 border-slate-200 dark:border-[#273B5C]/40 opacity-70'
                    : 'bg-white dark:bg-[#1C2B45] border-slate-200 dark:border-[#273B5C] hover:border-[#477BFA]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                      task.completed
                        ? 'bg-[#22C58B] border-[#22C58B] text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                      {task.title}
                    </p>
                    <span className="text-[10px] text-slate-400 capitalize">{task.skill} • {task.durationMinutes} mins</span>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  task.priority === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weakness Alert Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F5A623]" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">AI Weakness Hunter</h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-[#477BFA]">
                Adaptive Engine
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-[#A4B1C4] leading-relaxed mb-4">
              {readingAttempts.length + writingSubs.length + speakingSubs.length === 0
                ? "You haven't completed any test drills yet. Complete your first Reading or Writing exercise so the AI Weakness Hunter can analyze your specific error patterns."
                : "Based on your recent test submissions, the AI engine is tracking your performance across True/False/Not Given, Coherence linkers, and task pacing."}
            </p>
          </div>

          <button
            onClick={() => onNavigate('weakness-hunter')}
            className="w-full py-2.5 rounded-xl bg-[#F5A623]/15 hover:bg-[#F5A623]/25 text-[#F5A623] text-xs font-bold transition-colors cursor-pointer text-center"
          >
            Launch Targeted Weakness Drills →
          </button>
        </div>
      </div>

      {/* 5. VOCABULARY OF THE DAY BANNER */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#17243A] to-[#1C2B45] border border-[#273B5C] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#36C6D9]/20 text-[#36C6D9] flex items-center justify-center shrink-0">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-base text-white">Ubiquitous</span>
              <span className="text-xs text-[#36C6D9] font-mono">/juːˈbɪk.wɪ.təs/</span>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-bold text-[#22C58B]">Band 8.5+</span>
            </div>
            <p className="text-xs text-[#A4B1C4] mt-1">
              "Smartphones have achieved an almost ubiquitous presence across both developing and industrialized economies."
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('vocabulary')}
          className="px-4 py-2 rounded-xl bg-[#36C6D9] hover:bg-[#2fb0c2] text-slate-900 text-xs font-bold shrink-0 cursor-pointer"
        >
          Explore 100+ IELTS Words
        </button>
      </div>
    </div>
  );
};
