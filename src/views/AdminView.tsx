import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Server,
  Database,
  Cpu,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { ACADEMIC_READING_TEST, GENERAL_TRAINING_READING_TEST } from '../data/readingData';
import { SAMPLE_LISTENING_TEST } from '../data/listeningData';
import { WRITING_TASKS } from '../data/writingData';
import { SPEAKING_SETS } from '../data/speakingData';
import { VOCABULARY_LIST } from '../data/vocabularyData';
import { GRAMMAR_LESSONS } from '../data/grammarData';

export const AdminView: React.FC = () => {
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealthStatus(data);
    } catch (e) {
      setHealthStatus({ status: 'offline', error: 'Server unreachable' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const totalReadingQuestions =
    ACADEMIC_READING_TEST.passages.reduce((acc, p) => acc + p.questions.length, 0) +
    GENERAL_TRAINING_READING_TEST.passages.reduce((acc, p) => acc + p.questions.length, 0);

  const totalListeningQuestions = SAMPLE_LISTENING_TEST.sections.reduce(
    (acc, s) => acc + s.questions.length,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#22C58B]">Admin & Telemetry</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              Protected Area
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            System Health & Question Bank Inventory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Live diagnostic overview of backend services, Gemini AI endpoints, and educational content assets.
          </p>
        </div>

        <button
          onClick={checkHealth}
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#17243A] hover:bg-slate-200 dark:hover:bg-[#1C2B45] text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#273B5C] flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Health Check</span>
        </button>
      </div>

      {/* Server & AI Status Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-500">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-semibold">Backend Server</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {healthStatus?.status === 'ok' ? 'Online & Healthy' : 'Checking status...'}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${healthStatus?.aiAvailable ? 'bg-[#477BFA]/15 text-[#477BFA]' : 'bg-[#F5A623]/15 text-[#F5A623]'}`}>
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-semibold">Gemini 3.8 AI Engine</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${healthStatus?.aiAvailable ? 'bg-[#22C58B]' : 'bg-[#F5A623]'}`} />
                {healthStatus?.aiAvailable ? 'Live API Key Connected' : 'Heuristic Mode Active'}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#36C6D9]/15 text-[#36C6D9]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-semibold">Persistence Layer</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Cloud Firestore & Auth
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Inventory Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Original Content Bank Inventory
        </h3>
        <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
          Independent practice items designed in accordance with official IELTS band assessment rubrics.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <BookOpen className="w-5 h-5 text-[#36C6D9] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{totalReadingQuestions}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Reading Items</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <Headphones className="w-5 h-5 text-[#477BFA] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{totalListeningQuestions}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Listening Items</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <PenTool className="w-5 h-5 text-[#22C58B] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{WRITING_TASKS.length}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Writing Tasks</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <Mic className="w-5 h-5 text-[#F5A623] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{SPEAKING_SETS.length * 3}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Speaking Parts</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <ShieldCheck className="w-5 h-5 text-[#36C6D9] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{VOCABULARY_LIST.length}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Vocabulary Cards</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
            <CheckCircle2 className="w-5 h-5 text-[#22C58B] mx-auto mb-1" />
            <span className="text-xl font-black text-slate-900 dark:text-white">{GRAMMAR_LESSONS.length}</span>
            <span className="text-[10px] text-slate-400 block font-semibold">Grammar Modules</span>
          </div>
        </div>
      </div>
    </div>
  );
};
