import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  Highlighter,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';
import { ReadingTest, ReadingPassage, ReadingQuestion, ExamType } from '../types';
import { ACADEMIC_READING_TEST, GENERAL_TRAINING_READING_TEST } from '../data/readingData';
import { rawScoreToReadingBand } from '../utils/ieltsScoring';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const ReadingView: React.FC = () => {
  const { currentUser } = useAuth();
  const [examType, setExamType] = useState<ExamType>('academic');
  const [activePassageIndex, setActivePassageIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [qId: string]: string }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<{ [qId: string]: boolean }>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(60 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Active test
  const test: ReadingTest = examType === 'academic' ? ACADEMIC_READING_TEST : GENERAL_TRAINING_READING_TEST;
  const currentPassage = test.passages[activePassageIndex] || test.passages[0];

  const timerRef = useRef<any>(null);

  // Countdown timer
  useEffect(() => {
    if (isTimerRunning && !isSubmitted) {
      timerRef.current = setInterval(() => {
        setTimeRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, isSubmitted]);

  // Handle Answer Selection
  const handleAnswerChange = (qId: string, val: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const toggleFlag = (qId: string) => {
    setFlaggedQuestions((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  // Calculate results
  const allQuestions: ReadingQuestion[] = test.passages.flatMap((p) => p.questions);
  const totalQuestionsCount = allQuestions.length;

  let rawScore = 0;
  allQuestions.forEach((q) => {
    const userAns = (answers[q.id] || '').trim().toLowerCase();
    const correct = q.correctAnswer.trim().toLowerCase();
    if (userAns === correct) rawScore += 1;
  });

  const estimatedBand = rawScoreToReadingBand(rawScore, examType);

  const handleSubmitTest = () => {
    setIsSubmitted(true);
    setIsTimerRunning(false);
    setShowSubmitModal(false);

    const attempt = {
      id: 'read_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      rawScore,
      maxScore: totalQuestionsCount,
      band: estimatedBand,
      examType,
      testTitle: test.title,
    };

    // Save attempt to StorageService
    StorageService.saveReadingAttempt(attempt);

    // Save to Firestore if authenticated
    if (currentUser?.uid) {
      UserService.saveReadingAttempt(currentUser.uid, attempt).catch((err) => {
        console.warn('Firestore reading attempt write error:', err);
      });
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-in fade-in">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Official Computer-Based UI</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#477BFA]/10 text-[#477BFA] font-bold">
              {examType === 'academic' ? 'Academic Reading' : 'General Training Reading'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            IELTS Reading Practice Lab
          </h1>
        </div>

        {/* Track Switcher & Timer */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center bg-slate-100 dark:bg-[#17243A] p-1 rounded-xl border border-slate-200 dark:border-[#273B5C]">
            <button
              onClick={() => {
                setExamType('academic');
                setActivePassageIndex(0);
                setIsSubmitted(false);
                setAnswers({});
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examType === 'academic' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Academic
            </button>
            <button
              onClick={() => {
                setExamType('general');
                setActivePassageIndex(0);
                setIsSubmitted(false);
                setAnswers({});
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examType === 'general' ? 'bg-[#36C6D9] text-slate-900 shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              General Training
            </button>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C]">
            <Clock className="w-4 h-4 text-[#477BFA]" />
            <span className="font-mono text-xs font-black text-slate-900 dark:text-white">
              {formatTimer(timeRemainingSeconds)}
            </span>
          </div>

          {!isSubmitted && (
            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-4 py-2 rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              Submit Test
            </button>
          )}
        </div>
      </div>

      {/* Two-Panel Split Layout (Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
        {/* Left Panel: Passage Text with Highlighting (6 cols) */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs overflow-hidden">
          {/* Passage Switcher Bar */}
          <div className="p-3 border-b border-slate-200 dark:border-[#273B5C] bg-slate-50 dark:bg-[#101827] flex items-center justify-between">
            <div className="flex items-center gap-2">
              {test.passages.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActivePassageIndex(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    activePassageIndex === idx
                      ? 'bg-[#477BFA] text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:text-[#A4B1C4] dark:hover:text-white'
                  }`}
                >
                  Passage {p.sectionNumber}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Text Highlighter Available</span>
          </div>

          {/* Passage Content Viewer */}
          <div className="p-6 overflow-y-auto space-y-4 max-h-[600px] text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
            <div>
              <h2 className="text-base sm:text-lg font-sans font-bold text-slate-900 dark:text-white">
                {currentPassage.title}
              </h2>
              {currentPassage.subtitle && (
                <p className="text-xs font-sans text-[#36C6D9] mt-0.5">{currentPassage.subtitle}</p>
              )}
            </div>

            <div className="border-t border-slate-100 dark:border-[#273B5C]/60 pt-4 space-y-4">
              {currentPassage.content.split('\n\n').map((para, i) => (
                <p key={i} className="leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Interactive Questions (6 cols) */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs overflow-hidden">
          <div className="p-3 border-b border-slate-200 dark:border-[#273B5C] bg-slate-50 dark:bg-[#101827] flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Passage {currentPassage.sectionNumber} Questions</span>
            <span>{currentPassage.questions.length} Items</span>
          </div>

          <div className="p-6 overflow-y-auto space-y-6 max-h-[600px]">
            {currentPassage.questions.map((q) => {
              const userVal = answers[q.id] || '';
              const isFlagged = flaggedQuestions[q.id];
              const isCorrect = userVal.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isSubmitted
                      ? isCorrect
                        ? 'border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20'
                        : 'border-red-300 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] font-bold text-xs flex items-center justify-center shrink-0">
                        {q.questionNumber}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {q.type.replace(/-/g, ' ')}
                      </span>
                    </div>

                    {!isSubmitted && (
                      <button
                        onClick={() => toggleFlag(q.id)}
                        className={`p-1.5 rounded-md text-xs cursor-pointer ${
                          isFlagged ? 'bg-amber-500/20 text-amber-500' : 'text-slate-400 hover:text-slate-600'
                        }`}
                        title="Flag for review"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <p className="text-xs font-medium text-slate-900 dark:text-white leading-relaxed mb-3">
                    {q.prompt}
                  </p>

                  {/* True/False/Not Given or Yes/No/Not Given Buttons */}
                  {(q.type === 'true-false-not-given' || q.type === 'yes-no-not-given') && (
                    <div className="grid grid-cols-3 gap-2">
                      {(q.type === 'true-false-not-given' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN']).map(
                        (option) => (
                          <button
                            key={option}
                            onClick={() => handleAnswerChange(q.id, option)}
                            disabled={isSubmitted}
                            className={`py-2 px-3 text-xs font-bold rounded-lg border cursor-pointer transition-colors ${
                              userVal === option
                                ? 'bg-[#477BFA] text-white border-[#477BFA]'
                                : 'border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-[#A4B1C4] hover:bg-slate-50 dark:hover:bg-[#17243A]'
                            }`}
                          >
                            {option}
                          </button>
                        )
                      )}
                    </div>
                  )}

                  {/* Multiple Choice Options */}
                  {q.type === 'multiple-choice' && q.options && (
                    <div className="space-y-1.5">
                      {q.options.map((opt) => (
                        <div
                          key={opt}
                          onClick={() => !isSubmitted && handleAnswerChange(q.id, opt)}
                          className={`p-2.5 rounded-lg border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                            userVal === opt
                              ? 'border-[#477BFA] bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] font-semibold'
                              : 'border-slate-200 dark:border-[#273B5C] text-slate-700 dark:text-[#A4B1C4] hover:bg-slate-50 dark:hover:bg-[#17243A]'
                          }`}
                        >
                          <span>{opt}</span>
                          {userVal === opt && <CheckCircle2 className="w-4 h-4 text-[#477BFA]" />}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sentence Completion / Free Text / Dropdown */}
                  {q.type === 'sentence-completion' && q.options && (
                    <div className="grid grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleAnswerChange(q.id, opt)}
                          disabled={isSubmitted}
                          className={`py-2 px-3 text-xs font-semibold rounded-lg border cursor-pointer transition-colors ${
                            userVal === opt
                              ? 'bg-[#477BFA] text-white border-[#477BFA]'
                              : 'border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-[#A4B1C4]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Submission Evidence & Explanation Dropdown */}
                  {isSubmitted && (
                    <div className="mt-3 pt-3 border-t border-slate-200 dark:border-[#273B5C] text-xs space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        {isCorrect ? (
                          <span className="text-[#22C58B] font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </span>
                        ) : (
                          <span className="text-red-500 font-bold flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Incorrect (Your answer: {userVal || 'Unanswered'})
                          </span>
                        )}
                        <span className="text-slate-400">• Correct: <strong className="text-slate-900 dark:text-white">{q.correctAnswer}</strong></span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-[#17243A] text-[11px] text-slate-600 dark:text-[#A4B1C4] leading-relaxed">
                        <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">Explanation:</span>
                        {q.explanation}
                        <div className="mt-1.5 p-1.5 bg-[#477BFA]/10 rounded border border-[#477BFA]/20 text-[#477BFA] dark:text-[#36C6D9] font-medium">
                          <strong>Passage Evidence:</strong> "{q.passageEvidence}"
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Banner when Submitted */}
      {isSubmitted && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#17243A] via-[#1C2B45] to-[#101827] border border-[#273B5C] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 animate-in fade-in">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Diagnostic Result</span>
            <h3 className="text-xl font-black mt-1">Reading Test Completed</h3>
            <p className="text-xs text-[#A4B1C4] mt-1">
              Raw Score: <strong className="text-white">{rawScore}</strong> / {totalQuestionsCount} items correct
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center px-6 py-2.5 rounded-xl bg-[#101827] border border-[#273B5C]">
              <span className="text-[10px] text-[#A4B1C4] block uppercase font-bold">Estimated Band</span>
              <span className="text-3xl font-black text-[#22C58B]">Band {estimatedBand.toFixed(1)}</span>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                setAnswers({});
                setTimeRemainingSeconds(60 * 60);
                setIsTimerRunning(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold cursor-pointer"
            >
              Retake Practice Test
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 text-center space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Submit Reading Test?</h3>
            <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
              You have answered {Object.keys(answers).length} out of {totalQuestionsCount} questions. Once submitted, your raw score and estimated band will be generated.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-slate-300"
              >
                Continue Test
              </button>
              <button
                onClick={handleSubmitTest}
                className="flex-1 py-2 text-xs font-bold rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white shadow-xs"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
