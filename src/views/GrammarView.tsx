import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { GRAMMAR_LESSONS } from '../data/grammarData';
import { GrammarLesson } from '../types';

export const GrammarView: React.FC = () => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<{ [qId: string]: boolean }>({});

  const lesson: GrammarLesson = GRAMMAR_LESSONS[activeLessonIndex];

  const handleSelectOption = (qId: string, idx: number) => {
    if (submittedQuiz[qId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleCheckQuiz = (qId: string) => {
    setSubmittedQuiz((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#22C58B]">Grammatical Range & Accuracy</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              Band 7.0 to 9.0 Structures
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            IELTS Grammar Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Master complex sentence constructions, passive formulations, and inverted adverbials to maximize your writing and speaking criteria bands.
          </p>
        </div>

        {/* Lesson Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {GRAMMAR_LESSONS.map((l, idx) => (
            <button
              key={l.id}
              onClick={() => {
                setActiveLessonIndex(idx);
                setSelectedAnswers({});
                setSubmittedQuiz({});
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors shrink-0 ${
                activeLessonIndex === idx
                  ? 'bg-[#477BFA] text-white shadow-xs'
                  : 'bg-white dark:bg-[#17243A] text-slate-600 dark:text-[#A4B1C4] border border-slate-200 dark:border-[#273B5C]'
              }`}
            >
              Lesson {idx + 1}: {l.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Explanation, Syntax Formula & Examples */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">{lesson.category}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                {lesson.bandImpact}
              </span>
            </div>

            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {lesson.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lesson.explanation}
            </p>

            {/* Formula Box */}
            <div className="p-4 rounded-xl bg-[#101827] text-white border border-[#273B5C] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#477BFA] block">Syntax Formula:</span>
              <p className="font-mono text-xs text-[#36C6D9] font-bold">{lesson.formula}</p>
            </div>

            {/* High-Band Correct Models */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C58B]" /> Certified Band 8.5+ Examples:
              </span>
              <div className="space-y-1.5">
                {lesson.correctExamples.map((ex, i) => (
                  <div key={i} className="p-3 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-xs text-slate-800 dark:text-emerald-300 font-medium">
                    "{ex}"
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistakes & Corrections */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-red-500 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Common Candidate Pitfalls to Avoid:
              </span>
              <div className="space-y-2.5">
                {lesson.commonMistakes.map((cm, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-xs space-y-1">
                    <p className="text-red-400 line-through">"{cm.mistake}"</p>
                    <p className="text-[#22C58B] font-semibold">"{cm.correction}"</p>
                    <p className="text-[10px] text-slate-400 italic">Rule: {cm.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Interactive Quiz */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#477BFA]" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Knowledge Check Quiz</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
              Select the grammatically accurate construction to solidify the rule.
            </p>

            <div className="space-y-6 pt-2">
              {lesson.quizQuestions.map((q) => {
                const userChoice = selectedAnswers[q.id];
                const isChecked = submittedQuiz[q.id];
                const isCorrect = userChoice === q.correctIndex;

                return (
                  <div key={q.id} className="space-y-3">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {q.question}
                    </p>

                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => (
                        <div
                          key={oIdx}
                          onClick={() => handleSelectOption(q.id, oIdx)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                            userChoice === oIdx
                              ? isChecked
                                ? isCorrect
                                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500 font-bold'
                                  : 'border-red-500 bg-red-500/10 text-red-500'
                                : 'border-[#477BFA] bg-[#477BFA]/10 text-[#477BFA] font-bold'
                              : 'border-slate-200 dark:border-[#273B5C] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#101827]'
                          }`}
                        >
                          {opt}
                        </div>
                      ))}
                    </div>

                    {!isChecked ? (
                      <button
                        onClick={() => handleCheckQuiz(q.id)}
                        disabled={userChoice === undefined}
                        className="w-full py-2 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] disabled:opacity-40 text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-xs">
                        <div className="flex items-center gap-1.5 mb-1">
                          {isCorrect ? (
                            <span className="text-[#22C58B] font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Correct!
                            </span>
                          ) : (
                            <span className="text-red-500 font-bold flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Incorrect
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
