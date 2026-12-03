import React, { useState, useEffect, useRef } from 'react';
import {
  Headphones,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ArrowRight,
  FileText,
  Sliders,
} from 'lucide-react';
import { ListeningTest, ListeningSection, ListeningQuestion } from '../types';
import { SAMPLE_LISTENING_TEST } from '../data/listeningData';
import { rawScoreToListeningBand } from '../utils/ieltsScoring';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const ListeningView: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [examMode, setExamMode] = useState<'official' | 'learning'>('learning');
  const [hasPlayedOnce, setHasPlayedOnce] = useState<{ [secId: string]: boolean }>({});

  const [answers, setAnswers] = useState<{ [qId: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(30 * 60);

  const test: ListeningTest = SAMPLE_LISTENING_TEST;
  const currentSection: ListeningSection = test.sections[activeSectionIndex];

  const speechUtteranceRef = useRef<any>(null);
  const progressIntervalRef = useRef<any>(null);

  // Play audio script using SpeechSynthesis with accent modulation
  const handlePlayAudio = () => {
    if (!('speechSynthesis' in window)) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      clearInterval(progressIntervalRef.current);
      return;
    }

    // In official exam mode, prohibit replay if already played
    if (examMode === 'official' && hasPlayedOnce[currentSection.id]) {
      alert('In Official Exam Mode, audio may only be heard once, simulating real IELTS test conditions.');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentSection.audioScript);
    utterance.rate = playbackSpeed;

    // Pick appropriate accent voice if available
    const voices = window.speechSynthesis.getVoices();
    if (currentSection.accent === 'British') {
      const gbVoice = voices.find((v) => v.lang.includes('en-GB'));
      if (gbVoice) utterance.voice = gbVoice;
    } else if (currentSection.accent === 'Australian') {
      const auVoice = voices.find((v) => v.lang.includes('en-AU'));
      if (auVoice) utterance.voice = auVoice;
    } else if (currentSection.accent === 'American') {
      const usVoice = voices.find((v) => v.lang.includes('en-US'));
      if (usVoice) utterance.voice = usVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setHasPlayedOnce((prev) => ({ ...prev, [currentSection.id]: true }));
      setAudioProgress(0);

      // Estimate duration based on word count
      const words = currentSection.audioScript.split(' ').length;
      const estimatedSecs = (words / (140 * playbackSpeed)) * 60;
      const stepMs = 500;
      const totalSteps = (estimatedSecs * 1000) / stepMs;
      let currentStep = 0;

      progressIntervalRef.current = setInterval(() => {
        currentStep++;
        const pct = Math.min(100, Math.round((currentStep / totalSteps) * 100));
        setAudioProgress(pct);
      }, stepMs);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setAudioProgress(100);
      clearInterval(progressIntervalRef.current);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      clearInterval(progressIntervalRef.current);
    };

    window.speechSynthesis.speak(utterance);
    speechUtteranceRef.current = utterance;
  };

  const handleStopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    clearInterval(progressIntervalRef.current);
  };

  useEffect(() => {
    return () => {
      handleStopAudio();
    };
  }, [activeSectionIndex]);

  const handleAnswerChange = (qId: string, val: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  // Marking calculation
  const allQuestions: ListeningQuestion[] = test.sections.flatMap((s) => s.questions);
  let rawScore = 0;
  allQuestions.forEach((q) => {
    const userVal = (answers[q.id] || '').trim().toLowerCase();
    const correct = q.correctAnswer.trim().toLowerCase();
    if (userVal === correct) rawScore += 1;
  });

  const estimatedBand = rawScoreToListeningBand(rawScore);

  const handleSubmit = () => {
    handleStopAudio();
    setIsSubmitted(true);

    const attempt = {
      id: 'listen_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      rawScore,
      maxScore: allQuestions.length,
      band: estimatedBand,
      testTitle: test.title,
    };

    StorageService.saveListeningAttempt(attempt);

    if (currentUser?.uid) {
      UserService.saveListeningAttempt(currentUser.uid, attempt).catch((err) => {
        console.warn('Firestore listening write warning:', err);
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">Audio Simulation</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#36C6D9]/10 text-[#36C6D9] font-bold">
              All 4 Official Sections
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            IELTS Listening Practice Lab
          </h1>
        </div>

        {/* Mode Selector & Submit */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-[#17243A] p-1 rounded-xl border border-slate-200 dark:border-[#273B5C]">
            <button
              onClick={() => setExamMode('learning')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examMode === 'learning' ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Learning Mode (Replay On)
            </button>
            <button
              onClick={() => setExamMode('official')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                examMode === 'official' ? 'bg-[#F5A623] text-slate-900 shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
              }`}
            >
              Official Test Mode (Single Play)
            </button>
          </div>

          {!isSubmitted && (
            <button
              onClick={handleSubmit}
              className="px-4 py-2 rounded-xl bg-[#22C58B] hover:bg-[#1eb37d] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              Submit & Mark
            </button>
          )}
        </div>
      </div>

      {/* Audio Player Control Bar */}
      <div className="p-5 rounded-2xl bg-[#17243A] border border-[#273B5C] text-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <button
              onClick={handlePlayAudio}
              className="w-12 h-12 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white flex items-center justify-center shadow-md shadow-[#477BFA]/30 cursor-pointer transition-transform active:scale-95"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#36C6D9]">
                {currentSection.title} • {currentSection.accent} Accent
              </span>
              <h3 className="text-sm font-bold text-white leading-tight">
                {currentSection.contextDescription}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Speed adjuster in Learning Mode */}
            {examMode === 'learning' && (
              <div className="flex items-center gap-1 bg-[#101827] px-2.5 py-1 rounded-lg border border-[#273B5C] text-xs">
                <Sliders className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                  className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  <option value={0.85} className="bg-[#17243A]">0.85x</option>
                  <option value={1.0} className="bg-[#17243A]">1.0x (Normal)</option>
                  <option value={1.15} className="bg-[#17243A]">1.15x</option>
                </select>
              </div>
            )}

            <button
              onClick={handleStopAudio}
              className="p-2 rounded-lg bg-[#101827] border border-[#273B5C] text-slate-300 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="h-2 w-full bg-[#101827] rounded-full overflow-hidden">
            <div
              style={{ width: `${audioProgress}%` }}
              className="h-full bg-gradient-to-r from-[#477BFA] to-[#36C6D9] transition-all duration-300"
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>{isPlaying ? 'Playing Audio...' : 'Audio Ready'}</span>
            <span>{audioProgress}%</span>
          </div>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {test.sections.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => {
              handleStopAudio();
              setActiveSectionIndex(idx);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors shrink-0 ${
              activeSectionIndex === idx
                ? 'bg-[#477BFA] text-white shadow-xs'
                : 'bg-white dark:bg-[#17243A] text-slate-600 dark:text-[#A4B1C4] border border-slate-200 dark:border-[#273B5C]'
            }`}
          >
            Section {sec.sectionNumber}
          </button>
        ))}
      </div>

      {/* Questions Grid */}
      <div className="space-y-4">
        {currentSection.questions.map((q) => {
          const userVal = answers[q.id] || '';
          const isCorrect = userVal.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

          return (
            <div
              key={q.id}
              className={`p-5 rounded-2xl border transition-all ${
                isSubmitted
                  ? isCorrect
                    ? 'border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-red-300 dark:border-red-900/60 bg-red-50/40 dark:bg-red-950/20'
                  : 'bg-white dark:bg-[#17243A] border-slate-200 dark:border-[#273B5C]'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-md bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] font-bold text-xs flex items-center justify-center shrink-0">
                  {q.questionNumber}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {q.type.replace(/-/g, ' ')}
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
                {q.prompt}
              </p>

              {/* Form / Note Completion input */}
              {(q.type === 'form-completion' || q.type === 'note-completion') && (
                <div className="max-w-md">
                  <input
                    type="text"
                    value={userVal}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    disabled={isSubmitted}
                    placeholder="Type your exact answer here..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-slate-50 dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                  />
                </div>
              )}

              {/* Multiple Choice Options */}
              {q.type === 'multiple-choice' && q.options && (
                <div className="space-y-1.5 max-w-lg">
                  {q.options.map((opt) => (
                    <div
                      key={opt}
                      onClick={() => !isSubmitted && handleAnswerChange(q.id, opt)}
                      className={`p-2.5 rounded-lg border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                        userVal === opt
                          ? 'border-[#477BFA] bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] font-semibold'
                          : 'border-slate-200 dark:border-[#273B5C] text-slate-700 dark:text-[#A4B1C4] hover:bg-slate-50 dark:hover:bg-[#101827]'
                      }`}
                    >
                      <span>{opt}</span>
                      {userVal === opt && <CheckCircle2 className="w-4 h-4 text-[#477BFA]" />}
                    </div>
                  ))}
                </div>
              )}

              {/* Submitted Feedback & Transcript Clue */}
              {isSubmitted && (
                <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#273B5C] text-xs space-y-1.5">
                  <div className="flex items-center gap-2">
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

                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                    {q.explanation}
                  </p>

                  <div className="p-2 rounded-lg bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] border border-[#477BFA]/20 text-[11px]">
                    <strong>Audio Transcript Evidence:</strong> "{q.transcriptEvidence}"
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Results Banner when Submitted */}
      {isSubmitted && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#17243A] via-[#1C2B45] to-[#101827] border border-[#273B5C] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 animate-in fade-in">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Diagnostic Result</span>
            <h3 className="text-xl font-black mt-1">Listening Test Completed</h3>
            <p className="text-xs text-[#A4B1C4] mt-1">
              Raw Score: <strong className="text-white">{rawScore}</strong> / {allQuestions.length} items correct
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
                setHasPlayedOnce({});
              }}
              className="px-5 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold cursor-pointer"
            >
              Retake Listening Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
