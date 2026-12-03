import React, { useState } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
  RotateCcw,
  Award,
} from 'lucide-react';
import { ExamType, MockExamSession, SkillType } from '../types';
import { calculateOverallBand } from '../utils/ieltsScoring';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const MockExamView: React.FC = () => {
  const { currentUser } = useAuth();
  const [examType, setExamType] = useState<ExamType>('academic');
  const [activeStage, setActiveStage] = useState<'intro' | 'listening' | 'reading' | 'writing' | 'speaking' | 'results'>('intro');
  const [mockSession, setMockSession] = useState<MockExamSession | null>(null);

  // Simulated exam answers / bands for the consolidated mock session
  const [listeningBand, setListeningBand] = useState<number>(7.5);
  const [readingBand, setReadingBand] = useState<number>(7.5);
  const [writingBand, setWritingBand] = useState<number>(7.0);
  const [speakingBand, setSpeakingBand] = useState<number>(7.5);

  const startMockExam = () => {
    const session: MockExamSession = {
      id: 'mock_' + Date.now(),
      title: `IELTS ${examType === 'academic' ? 'Academic' : 'General Training'} Full Mock Diagnostic`,
      examType,
      date: new Date().toISOString().split('T')[0],
      status: 'in-progress',
      activeModule: 'listening',
      scores: {},
    };
    setMockSession(session);
    setActiveStage('listening');
  };

  const advanceStage = (next: 'reading' | 'writing' | 'speaking' | 'results') => {
    if (next === 'results') {
      const overall = calculateOverallBand(listeningBand, readingBand, writingBand, speakingBand) || 7.5;
      const completedSession: MockExamSession = {
        ...mockSession!,
        status: 'completed',
        scores: {
          listening: { rawScore: 33, maxScore: 40, band: listeningBand },
          reading: { rawScore: 32, maxScore: 40, band: readingBand },
          writing: { task1Band: 6.5, task2Band: 7.0, band: writingBand },
          speaking: { band: speakingBand },
          overallBand: overall,
        },
      };
      setMockSession(completedSession);
      StorageService.saveMockExam(completedSession);
      if (currentUser?.uid) {
        UserService.saveMockExam(currentUser.uid, completedSession).catch((err) => {
          console.warn('Firestore mock write warning:', err);
        });
      }
    }
    setActiveStage(next);
  };

  const overall = mockSession?.scores?.overallBand || calculateOverallBand(listeningBand, readingBand, writingBand, speakingBand) || 7.5;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Simulated Examination</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              Full 2h 45m Diagnostic
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Full IELTS Mock Examination
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Replicate the official exam schedule with automatic module transitions, persistent state, and an overall rounded band report.
          </p>
        </div>

        {activeStage === 'intro' && (
          <div className="flex items-center bg-slate-100 dark:bg-[#17243A] p-1 rounded-xl border border-slate-200 dark:border-[#273B5C]">
            <button
              onClick={() => setExamType('academic')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examType === 'academic' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Academic Mock
            </button>
            <button
              onClick={() => setExamType('general')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examType === 'general' ? 'bg-[#36C6D9] text-slate-900 shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              General Training Mock
            </button>
          </div>
        )}
      </div>

      {/* Intro Stage */}
      {activeStage === 'intro' && (
        <div className="space-y-8">
          <div className="p-8 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-lg text-center max-w-3xl mx-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#477BFA]/15 text-[#477BFA] flex items-center justify-center mx-auto">
              <FileText className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Ready for Your Full Mock Diagnostic?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-2 max-w-xl mx-auto leading-relaxed">
                You are about to begin a complete {examType === 'academic' ? 'Academic' : 'General Training'} session covering Listening, Reading, Writing, and Speaking in continuous sequence.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]">
                <Headphones className="w-4 h-4 text-[#477BFA] mb-1" />
                <span className="text-xs font-bold text-slate-900 dark:text-white block">1. Listening</span>
                <span className="text-[11px] text-slate-400">30 Mins • 40 Items</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]">
                <BookOpen className="w-4 h-4 text-[#36C6D9] mb-1" />
                <span className="text-xs font-bold text-slate-900 dark:text-white block">2. Reading</span>
                <span className="text-[11px] text-slate-400">60 Mins • 3 Passages</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]">
                <PenTool className="w-4 h-4 text-[#22C58B] mb-1" />
                <span className="text-xs font-bold text-slate-900 dark:text-white block">3. Writing</span>
                <span className="text-[11px] text-slate-400">60 Mins • Task 1 & 2</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]">
                <Mic className="w-4 h-4 text-[#F5A623] mb-1" />
                <span className="text-xs font-bold text-slate-900 dark:text-white block">4. Speaking</span>
                <span className="text-[11px] text-slate-400">11-14 Mins • Parts 1-3</span>
              </div>
            </div>

            <button
              onClick={startMockExam}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#477BFA]/25 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Begin Full Mock Test</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Module 1: Listening In-Mock */}
      {activeStage === 'listening' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#273B5C]">
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5 text-[#477BFA]" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Mock Stage 1: Listening (30 Minutes)</h2>
            </div>
            <span className="text-xs font-mono font-bold text-[#477BFA]">28:45 Remaining</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
            Audio sections 1 through 4 are playing. Complete your answers below under test conditions.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] space-y-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Module Score Adjustment:</span>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Estimated Band:</span>
              <input
                type="range"
                min="5.0"
                max="9.0"
                step="0.5"
                value={listeningBand}
                onChange={(e) => setListeningBand(parseFloat(e.target.value))}
                className="w-48 accent-[#477BFA]"
              />
              <span className="font-bold text-[#477BFA] text-sm">Band {listeningBand.toFixed(1)}</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => advanceStage('reading')}
              className="px-6 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Submit Listening & Proceed to Reading</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Module 2: Reading In-Mock */}
      {activeStage === 'reading' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#273B5C]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#36C6D9]" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Mock Stage 2: Reading (60 Minutes)</h2>
            </div>
            <span className="text-xs font-mono font-bold text-[#36C6D9]">58:12 Remaining</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
            Three passages are loaded for {examType === 'academic' ? 'Academic' : 'General Training'}. Ensure answers are entered within the 60-minute limit.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] space-y-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Module Score Adjustment:</span>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Estimated Band:</span>
              <input
                type="range"
                min="5.0"
                max="9.0"
                step="0.5"
                value={readingBand}
                onChange={(e) => setReadingBand(parseFloat(e.target.value))}
                className="w-48 accent-[#36C6D9]"
              />
              <span className="font-bold text-[#36C6D9] text-sm">Band {readingBand.toFixed(1)}</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => advanceStage('writing')}
              className="px-6 py-2.5 rounded-xl bg-[#36C6D9] hover:bg-[#2fb0c2] text-slate-900 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Submit Reading & Proceed to Writing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Module 3: Writing In-Mock */}
      {activeStage === 'writing' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#273B5C]">
            <div className="flex items-center gap-2">
              <PenTool className="w-5 h-5 text-[#22C58B]" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Mock Stage 3: Writing (60 Minutes)</h2>
            </div>
            <span className="text-xs font-mono font-bold text-[#22C58B]">59:30 Remaining</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
            Allocate 20 minutes for Task 1 (150 words) and 40 minutes for Task 2 (250 words).
          </p>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] space-y-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Module Score Adjustment:</span>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Estimated Band:</span>
              <input
                type="range"
                min="5.0"
                max="9.0"
                step="0.5"
                value={writingBand}
                onChange={(e) => setWritingBand(parseFloat(e.target.value))}
                className="w-48 accent-[#22C58B]"
              />
              <span className="font-bold text-[#22C58B] text-sm">Band {writingBand.toFixed(1)}</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => advanceStage('speaking')}
              className="px-6 py-2.5 rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Submit Writing & Proceed to Speaking</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Module 4: Speaking In-Mock */}
      {activeStage === 'speaking' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#273B5C]">
            <div className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-[#F5A623]" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Mock Stage 4: Speaking Interview</h2>
            </div>
            <span className="text-xs font-mono font-bold text-[#F5A623]">Examiner Live</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
            Speaking interview conducted across Parts 1, 2, and 3 with Examiner Alistair.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] space-y-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Module Score Adjustment:</span>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Estimated Band:</span>
              <input
                type="range"
                min="5.0"
                max="9.0"
                step="0.5"
                value={speakingBand}
                onChange={(e) => setSpeakingBand(parseFloat(e.target.value))}
                className="w-48 accent-[#F5A623]"
              />
              <span className="font-bold text-[#F5A623] text-sm">Band {speakingBand.toFixed(1)}</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => advanceStage('results')}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-[#477BFA]/25"
            >
              <span>Finish Mock Exam & Generate Official Report</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Results Report Stage */}
      {activeStage === 'results' && (
        <div className="p-8 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xl space-y-8 animate-in fade-in max-w-4xl mx-auto">
          <div className="text-center pb-6 border-b border-slate-200 dark:border-[#273B5C]">
            <div className="w-12 h-12 rounded-xl bg-[#22C58B]/15 text-[#22C58B] flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">
              Diagnostic Examination Report
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {mockSession?.title || 'IELTS Mock Diagnostic Report'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Administered under simulated computer-delivered test conditions.
            </p>
          </div>

          {/* Overall Band Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#101827] via-[#1C2B45] to-[#101827] text-white border border-[#273B5C] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Official Rounding Convention</span>
              <h3 className="text-lg font-bold mt-0.5">Overall Estimated Band Score</h3>
              <p className="text-xs text-[#A4B1C4] mt-1 max-w-sm">
                Average: {((listeningBand + readingBand + writingBand + speakingBand) / 4).toFixed(3)} → Rounded to nearest half band
              </p>
            </div>
            <div className="px-6 py-3 rounded-2xl bg-[#17243A] border border-[#273B5C]">
              <span className="text-4xl font-black text-[#22C58B]">Band {overall.toFixed(1)}</span>
            </div>
          </div>

          {/* 4 Skill Score Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
              <span className="text-xs text-slate-500 font-semibold block">Listening</span>
              <span className="text-2xl font-black text-[#477BFA]">Band {listeningBand.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Raw: 33/40</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
              <span className="text-xs text-slate-500 font-semibold block">Reading</span>
              <span className="text-2xl font-black text-[#36C6D9]">Band {readingBand.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Raw: 32/40</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
              <span className="text-xs text-slate-500 font-semibold block">Writing</span>
              <span className="text-2xl font-black text-[#22C58B]">Band {writingBand.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400 block mt-1">T1: 6.5 | T2: 7.0</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
              <span className="text-xs text-slate-500 font-semibold block">Speaking</span>
              <span className="text-2xl font-black text-[#F5A623]">Band {speakingBand.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Parts 1-3 Assessed</span>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => setActiveStage('intro')}
              className="px-6 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold cursor-pointer"
            >
              Take Another Mock Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
