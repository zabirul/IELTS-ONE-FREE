import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  PenTool,
  Headphones,
  Mic,
  RotateCcw,
} from 'lucide-react';
import { WeaknessItem, SkillType } from '../types';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

interface WeaknessHunterViewProps {
  onNavigate: (view: string) => void;
}

export const WeaknessHunterView: React.FC<WeaknessHunterViewProps> = ({ onNavigate }) => {
  const { currentUser, userProfile } = useAuth();
  const [weaknesses, setWeaknesses] = useState<WeaknessItem[]>(StorageService.getWeaknesses());
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAiDiagnosis = async () => {
    setIsAnalyzing(true);
    try {
      const user = userProfile || StorageService.getUserProfile();
      let readAttempts = StorageService.getReadingAttempts();
      let listenAttempts = StorageService.getListeningAttempts();
      let wrtSubs = StorageService.getWritingSubmissions();

      if (currentUser?.uid) {
        const [r, l, w] = await Promise.all([
          UserService.getReadingAttempts(currentUser.uid).catch(() => []),
          UserService.getListeningAttempts(currentUser.uid).catch(() => []),
          UserService.getWritingSubmissions(currentUser.uid).catch(() => []),
        ]);
        if (r && r.length > 0) readAttempts = r;
        if (l && l.length > 0) listenAttempts = l;
        if (w && w.length > 0) wrtSubs = w;
      }

      const res = await fetch('/api/study/weakness-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: user,
          practiceHistory: {
            readingAttempts: readAttempts.length,
            listeningAttempts: listenAttempts.length,
            writingSubmissions: wrtSubs.length,
          },
        }),
      });

      const data = await res.json();
      if (data.top_weaknesses && data.top_weaknesses.length > 0) {
        const formatted: WeaknessItem[] = data.top_weaknesses.map((tw: any, idx: number) => ({
          id: 'w_ai_' + idx,
          skill: (tw.skill?.toLowerCase() || 'reading') as SkillType,
          question_type: tw.question_type || 'General Error',
          priority: tw.priority || 'High',
          evidence: tw.evidence || '',
          target_improvement: tw.target_improvement || '',
          recommendedAction: `Complete 10 focused questions on ${tw.question_type}.`,
        }));
        StorageService.saveWeaknesses(formatted);
        setWeaknesses(formatted);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSkillIcon = (skill: SkillType) => {
    switch (skill) {
      case 'listening': return <Headphones className="w-4 h-4 text-[#477BFA]" />;
      case 'reading': return <BookOpen className="w-4 h-4 text-[#36C6D9]" />;
      case 'writing': return <PenTool className="w-4 h-4 text-[#22C58B]" />;
      case 'speaking': return <Mic className="w-4 h-4 text-[#F5A623]" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">Algorithmic Error Analysis</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 font-bold">
              Evidence-Based
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            AI Weakness Hunter
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            We isolate recurring mistake patterns from your practice history so you can practice smarter, not longer.
          </p>
        </div>

        <button
          onClick={handleRunAiDiagnosis}
          disabled={isAnalyzing}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white text-xs font-bold shadow-md shadow-[#477BFA]/20 flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isAnalyzing ? 'Analyzing Test Records...' : 'Re-Run Error Diagnosis'}</span>
        </button>
      </div>

      {/* Weakness Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {weaknesses.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs hover:border-[#477BFA] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-[#101827]">
                    {getSkillIcon(item.skill)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">{item.skill}</span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.question_type}</h3>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    item.priority === 'High'
                      ? 'bg-red-500/15 text-red-500'
                      : 'bg-amber-500/15 text-amber-500'
                  }`}
                >
                  {item.priority} Priority
                </span>
              </div>

              {/* Supporting Evidence */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Test History Evidence:
                </span>
                <p className="text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                  {item.evidence}
                </p>
              </div>

              {/* Action Plan */}
              <div className="text-xs space-y-1">
                <span className="font-bold text-[#22C58B]">Target Improvement Strategy:</span>
                <p className="text-slate-600 dark:text-[#A4B1C4]">{item.target_improvement}</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate(item.skill)}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-[#101827] hover:bg-[#477BFA] hover:text-white dark:hover:bg-[#477BFA] text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Practice {item.skill} Drills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
