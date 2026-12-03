import React, { useState, useEffect, useRef } from 'react';
import {
  PenTool,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Save,
  ArrowRight,
  BookOpen,
  FileText,
  BarChart2,
} from 'lucide-react';
import { WritingEvaluation, WritingTaskData } from '../types';
import { WRITING_TASKS } from '../data/writingData';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const WritingView: React.FC = () => {
  const { currentUser, userProfile } = useAuth();
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const [essayText, setEssayText] = useState('');
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(40 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<WritingEvaluation | null>(null);
  const [history, setHistory] = useState<WritingEvaluation[]>(StorageService.getWritingSubmissions());
  const [draftSavedToast, setDraftSavedToast] = useState(false);

  useEffect(() => {
    if (currentUser?.uid) {
      UserService.getWritingSubmissions(currentUser.uid)
        .then((subs) => {
          if (subs && subs.length > 0) {
            setHistory(subs);
          }
        })
        .catch(() => {});
    }
  }, [currentUser]);

  const timerRef = useRef<any>(null);
  const activeTask = WRITING_TASKS[selectedTaskIndex];

  // Calculate live word count
  const words = essayText.trim().length > 0 ? essayText.trim().split(/\s+/).length : 0;
  const isWordTargetMet = words >= activeTask.minWords;

  // Load draft if available
  useEffect(() => {
    const draftKey = `ielts_writing_draft_${activeTask.id}`;
    const saved = localStorage.getItem(draftKey);
    if (saved) {
      setEssayText(saved);
    } else {
      setEssayText('');
    }
    setTimeRemainingSeconds(activeTask.timeLimitMinutes * 60);
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [selectedTaskIndex]);

  // Timer tick
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimeRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  const handleSaveDraft = () => {
    localStorage.setItem(`ielts_writing_draft_${activeTask.id}`, essayText);
    setDraftSavedToast(true);
    setTimeout(() => setDraftSavedToast(false), 2500);
  };

  const handleEvaluate = async () => {
    if (!essayText.trim() || words < 25) {
      alert('Please write at least 25 words before requesting evaluation.');
      return;
    }

    setIsSubmitting(true);
    setIsTimerRunning(false);

    try {
      const targetBand = userProfile?.targetBand || 7.5;
      const res = await fetch('/api/writing/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskType: activeTask.taskType,
          examType: activeTask.examType,
          prompt: activeTask.prompt,
          essayText,
          targetBand,
          wordCount: words,
        }),
      });

      const data = await res.json();
      const evaluationResult: WritingEvaluation = {
        id: 'wrt_eval_' + Date.now(),
        submissionId: 'sub_' + Date.now(),
        taskType: activeTask.taskType,
        examType: activeTask.examType,
        prompt: activeTask.prompt,
        essayText,
        wordCount: words,
        createdAt: new Date().toISOString(),
        estimated_band: data.estimated_band || 6.5,
        isAiConfigured: data.isAiConfigured ?? false,
        message: data.message,
        criteria: data.criteria,
        strengths: data.strengths || [],
        weaknesses: data.weaknesses || [],
        sentence_improvements: data.sentence_improvements || [],
        sample_high_band_paragraph: data.sample_high_band_paragraph || '',
        recommendations: data.recommendations || [],
      };

      StorageService.saveWritingSubmission(evaluationResult);
      if (currentUser?.uid) {
        await UserService.saveWritingSubmission(currentUser.uid, evaluationResult).catch((err) => {
          console.warn('Firestore write warning:', err);
        });
      }
      setEvaluation(evaluationResult);
      if (currentUser?.uid) {
        const subs = await UserService.getWritingSubmissions(currentUser.uid).catch(() => []);
        if (subs && subs.length > 0) {
          setHistory(subs);
        } else {
          setHistory(StorageService.getWritingSubmissions());
        }
      } else {
        setHistory(StorageService.getWritingSubmissions());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#22C58B]">Official Writing Lab</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              Task 1 & Task 2 Evaluator
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            AI Writing Evaluator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Write against official Academic & General prompts with live word counter, timing guidance, and rubric diagnostic analysis.
          </p>
        </div>

        {/* Task Selector Dropdown */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedTaskIndex}
            onChange={(e) => {
              setSelectedTaskIndex(parseInt(e.target.value, 10));
              setEvaluation(null);
            }}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#17243A] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA] cursor-pointer"
          >
            {WRITING_TASKS.map((t, idx) => (
              <option key={t.id} value={idx}>
                {t.taskType === 'task-1' ? 'Task 1' : 'Task 2'}: {t.title} ({t.examType.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Two-Panel Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (5 cols): Prompt & Visual Chart Data */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">
                {activeTask.taskType === 'task-1' ? 'Task 1 (20 Minutes • 150 Words)' : 'Task 2 (40 Minutes • 250 Words)'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#101827] text-slate-400">
                {activeTask.examType.toUpperCase()}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
              {activeTask.title}
            </h3>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {activeTask.prompt}
            </div>

            {/* Task 1 Visual Bar Chart Representation */}
            {activeTask.chartType === 'bar' && activeTask.chartDetails && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                  <span>Investment Data Breakdown</span>
                  <BarChart2 className="w-4 h-4 text-[#36C6D9]" />
                </div>

                <div className="space-y-3 pt-2">
                  {activeTask.chartDetails.labels.map((year, i) => (
                    <div key={year} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                        <span>Year {year}</span>
                        <span>Solar: ${activeTask.chartDetails?.datasets[0].data[i]}B | Wind: ${activeTask.chartDetails?.datasets[1].data[i]}B</span>
                      </div>
                      <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                        <div
                          style={{ width: `${(activeTask.chartDetails!.datasets[0].data[i] / 500) * 100}%` }}
                          className="bg-[#F5A623] h-full"
                          title="Solar"
                        />
                        <div
                          style={{ width: `${(activeTask.chartDetails!.datasets[1].data[i] / 500) * 100}%` }}
                          className="bg-[#36C6D9] h-full"
                          title="Wind"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-[10px] text-slate-400 italic pt-2">
                  {activeTask.chartDetails.notes}
                </p>
              </div>
            )}

            {/* General Training Letter Guidance */}
            {activeTask.letterGuidelines && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 space-y-2">
                <span className="text-xs font-bold text-[#36C6D9]">Assessment Checklist:</span>
                <ul className="text-xs text-slate-600 dark:text-[#A4B1C4] space-y-1.5 list-disc list-inside">
                  {activeTask.letterGuidelines.map((g, i) => (
                    <li key={i}>{g}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Writing Canvas & Diagnostic Feedback */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
            {/* Editor Top Bar: Live Counter & Timer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#273B5C]">
              {/* Word Count Pill */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-[#A4B1C4]">Word Count:</span>
                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    isWordTargetMet
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'bg-amber-500/15 text-amber-500'
                  }`}
                >
                  {words} / {activeTask.minWords} words
                </span>
              </div>

              {/* Countdown Timer */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#101827] text-xs font-mono font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#273B5C] cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[#477BFA]" />
                  <span>{formatTimer(timeRemainingSeconds)}</span>
                  <span className="text-[10px] text-slate-400">({isTimerRunning ? 'Pause' : 'Start'})</span>
                </button>

                <button
                  onClick={handleSaveDraft}
                  title="Save Draft"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-[#273B5C] text-slate-500 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                </button>
              </div>
            </div>

            {draftSavedToast && (
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 animate-in fade-in">
                <CheckCircle2 className="w-3.5 h-3.5" /> Draft saved to local storage.
              </div>
            )}

            {/* Distraction-Free Textarea */}
            <textarea
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Type your IELTS response here. Structure into clean paragraphs (Introduction, Body Paragraphs, and Conclusion)..."
              rows={16}
              className="w-full p-4 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-[#F4F7FC] focus:outline-none focus:border-[#477BFA] leading-relaxed resize-y font-normal"
            />

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => setEssayText('')}
                className="text-xs text-slate-400 hover:text-red-500 cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear canvas
              </button>

              <button
                onClick={handleEvaluate}
                disabled={isSubmitting || words < 25}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white text-xs font-bold shadow-md shadow-[#477BFA]/25 flex items-center gap-2 cursor-pointer disabled:opacity-40"
              >
                {isSubmitting ? (
                  <span>Evaluating Essay Rubric...</span>
                ) : (
                  <>
                    <span>Submit for Official AI Evaluation</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Diagnostic Report Section */}
          {evaluation && (
            <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-lg space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#273B5C]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#477BFA]">Diagnostic Assessment</span>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Official IELTS Writing Report</h3>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-[#22C58B]">Band {evaluation.estimated_band.toFixed(1)}</span>
                  <span className="text-[10px] text-slate-400 block">Overall Estimated</span>
                </div>
              </div>

              {/* 4 Criteria Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">
                      {evaluation.taskType === 'task-1' ? 'Task Achievement' : 'Task Response'}
                    </span>
                    <span className="text-[#477BFA]">Band {evaluation.criteria.task_achievement?.band?.toFixed(1) || '6.5'}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                    {evaluation.criteria.task_achievement?.feedback}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">Coherence & Cohesion</span>
                    <span className="text-[#477BFA]">Band {evaluation.criteria.coherence_cohesion?.band?.toFixed(1) || '6.5'}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                    {evaluation.criteria.coherence_cohesion?.feedback}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">Lexical Resource</span>
                    <span className="text-[#477BFA]">Band {evaluation.criteria.lexical_resource?.band?.toFixed(1) || '6.5'}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                    {evaluation.criteria.lexical_resource?.feedback}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">Grammar Range & Accuracy</span>
                    <span className="text-[#477BFA]">Band {evaluation.criteria.grammatical_range_accuracy?.band?.toFixed(1) || '6.5'}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                    {evaluation.criteria.grammatical_range_accuracy?.feedback}
                  </p>
                </div>
              </div>

              {/* Line-by-Line Sentence Improvements */}
              {evaluation.sentence_improvements?.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Targeted Sentence-Level Upgrades:
                  </span>
                  {evaluation.sentence_improvements.map((si, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-xs space-y-1">
                      <p className="text-red-400 line-through">"{si.original}"</p>
                      <p className="text-[#22C58B] font-semibold">"{si.improved}"</p>
                      <p className="text-[10px] text-slate-400 italic">Why: {si.reason}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Band 8.5+ Sample Paragraph */}
              <div className="p-4 rounded-xl bg-[#1C2B45] border border-[#36C6D9]/30 text-xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#36C6D9] block">
                  Examiner Model Excerpt (Band 8.5+):
                </span>
                <p className="text-slate-200 leading-relaxed italic">
                  "{evaluation.sample_high_band_paragraph}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
