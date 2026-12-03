import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Send,
  Award,
} from 'lucide-react';
import { SpeakingEvaluation } from '../types';
import { SPEAKING_SETS } from '../data/speakingData';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const SpeakingView: React.FC = () => {
  const { currentUser } = useAuth();
  const [selectedSetIndex, setSelectedSetIndex] = useState(0);
  const [activePart, setActivePart] = useState<1 | 2 | 3>(1);
  const [testMode, setTestMode] = useState<'practice' | 'mock'>('practice');

  // Part 1 & 3 state
  const [conversation, setConversation] = useState<{ sender: 'examiner' | 'student'; text: string }[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [studentInputText, setStudentInputText] = useState('');
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);

  // Part 2 state
  const [prepTimeRemaining, setPrepTimeRemaining] = useState(60);
  const [speakingTimeRemaining, setSpeakingTimeRemaining] = useState(120);
  const [part2Phase, setPart2Phase] = useState<'not-started' | 'preparing' | 'speaking' | 'completed'>('not-started');
  const [scratchpadNotes, setScratchpadNotes] = useState('');

  // Evaluation & Results
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<SpeakingEvaluation | null>(null);
  const [history, setHistory] = useState<SpeakingEvaluation[]>(StorageService.getSpeakingSubmissions());

  useEffect(() => {
    if (currentUser?.uid) {
      UserService.getSpeakingSessions(currentUser.uid)
        .then((sessions) => {
          if (sessions && sessions.length > 0) {
            setHistory(sessions);
          }
        })
        .catch(() => {});
    }
  }, [currentUser]);

  const prepTimerRef = useRef<any>(null);
  const speechTimerRef = useRef<any>(null);
  const recognitionRef = useRef<any>(null);

  const currentSet = SPEAKING_SETS[selectedSetIndex];

  // Initialize Part 1 on component mount
  useEffect(() => {
    initPart1();
  }, [selectedSetIndex]);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onstart = () => setIsSpeakingAudio(true);
      utterance.onend = () => setIsSpeakingAudio(false);
      utterance.onerror = () => setIsSpeakingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const initPart1 = () => {
    setActivePart(1);
    const firstQ = currentSet.part1.questions?.[0] || 'Hello! Could you introduce yourself and tell me what you do?';
    setConversation([{ sender: 'examiner', text: firstQ }]);
    setCurrentQuestionIndex(0);
    speakText(firstQ);
  };

  const startPart2 = () => {
    setActivePart(2);
    setPart2Phase('preparing');
    setPrepTimeRemaining(60);
    setSpeakingTimeRemaining(120);
    setScratchpadNotes('');

    if (prepTimerRef.current) clearInterval(prepTimerRef.current);

    speakText("Now, you have one minute to look at the cue card and write notes. Your preparation time begins now.");

    prepTimerRef.current = setInterval(() => {
      setPrepTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(prepTimerRef.current);
          startPart2Speaking();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const startPart2Speaking = () => {
    setPart2Phase('speaking');
    startSpeechRecognition();
    speakText("Thank you. Please begin speaking now. You have two minutes.");

    if (speechTimerRef.current) clearInterval(speechTimerRef.current);
    speechTimerRef.current = setInterval(() => {
      setSpeakingTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(speechTimerRef.current);
          finishPart2();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishPart2 = () => {
    stopSpeechRecognition();
    setPart2Phase('completed');
    speakText("Thank you very much. That concludes Part 2.");
  };

  const startPart3 = () => {
    setActivePart(3);
    const firstQ = currentSet.part3.questions?.[0] || 'Let us consider the broader societal impact of this topic.';
    setConversation([{ sender: 'examiner', text: firstQ }]);
    setCurrentQuestionIndex(0);
    speakText(firstQ);
  };

  // Speech Recognition Handling
  const startSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setStudentInputText((prev) => (prev ? prev + ' ' + currentTranscript : currentTranscript));
        };

        recognition.onerror = () => setIsRecording(false);
        recognition.onend = () => setIsRecording(false);

        recognition.start();
        recognitionRef.current = recognition;
        setIsRecording(true);
      } catch (err) {
        setIsRecording(false);
      }
    } else {
      setIsRecording(true); // Fallback manual text mode
    }
  };

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleStudentSubmit = async () => {
    if (!studentInputText.trim()) return;

    stopSpeechRecognition();

    const updated = [
      ...conversation,
      { sender: 'student' as const, text: studentInputText },
    ];
    setConversation(updated);
    const sentText = studentInputText;
    setStudentInputText('');

    const questionsList = activePart === 1 ? currentSet.part1.questions : currentSet.part3.questions;
    const nextIdx = currentQuestionIndex + 1;

    if (questionsList && nextIdx < questionsList.length) {
      setCurrentQuestionIndex(nextIdx);
      const nextQ = questionsList[nextIdx];
      setTimeout(() => {
        setConversation((prev) => [...prev, { sender: 'examiner', text: nextQ }]);
        speakText(nextQ);
      }, 700);
    } else {
      // Transition or finish
      if (activePart === 1) {
        setTimeout(() => {
          const trans = "Thank you. That concludes Part 1. We will now move on to Part 2.";
          setConversation((prev) => [...prev, { sender: 'examiner', text: trans }]);
          speakText(trans);
        }, 600);
      } else {
        // Evaluate conversation
        triggerEvaluation(updated.map((c) => `${c.sender}: ${c.text}`).join('\n\n'));
      }
    }
  };

  const triggerEvaluation = async (fullTranscript: string) => {
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/speaking/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          part: activePart,
          topic: currentSet.topic,
          fullTranscript,
          durationSeconds: 180,
        }),
      });
      const data = await res.json();
      const evalResult: SpeakingEvaluation = {
        id: 'spk_' + Date.now(),
        part: activePart,
        topic: currentSet.topic,
        createdAt: new Date().toISOString(),
        estimated_band: data.estimated_band || 6.5,
        isAiConfigured: data.isAiConfigured ?? false,
        criteria: data.criteria,
        strengths: data.strengths || [],
        weaknesses: data.weaknesses || [],
        recommended_improvements: data.recommended_improvements || [],
        sample_high_scoring_response: data.sample_high_scoring_response || '',
        transcript: fullTranscript,
        audioDurationSeconds: 180,
      };

      StorageService.saveSpeakingSubmission(evalResult);
      if (currentUser?.uid) {
        await UserService.saveSpeakingSession(currentUser.uid, evalResult).catch((err) => {
          console.warn('Firestore speaking write warning:', err);
        });
      }
      setEvaluation(evalResult);
      if (currentUser?.uid) {
        const sessions = await UserService.getSpeakingSessions(currentUser.uid).catch(() => []);
        if (sessions && sessions.length > 0) {
          setHistory(sessions);
        } else {
          setHistory(StorageService.getSpeakingSubmissions());
        }
      } else {
        setHistory(StorageService.getSpeakingSubmissions());
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">Official Speaking Simulator</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold">
              Parts 1, 2, & 3 Supported
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            AI Speaking Examiner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Experience realistic examiner pacing, spontaneous follow-up questions, and official 4-criteria diagnostic evaluation.
          </p>
        </div>

        {/* Part Tabs */}
        <div className="flex items-center bg-slate-100 dark:bg-[#17243A] p-1 rounded-xl border border-slate-200 dark:border-[#273B5C]">
          <button
            onClick={() => initPart1()}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              activePart === 1 ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
            }`}
          >
            Part 1: Interview
          </button>
          <button
            onClick={() => startPart2()}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              activePart === 2 ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
            }`}
          >
            Part 2: Cue Card
          </button>
          <button
            onClick={() => startPart3()}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              activePart === 3 ? 'bg-[#477BFA] text-white shadow-xs' : 'text-slate-600 dark:text-[#A4B1C4]'
            }`}
          >
            Part 3: Discussion
          </button>
        </div>
      </div>

      {/* Main Interaction Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Examiner Conversation & Live Voice */}
        <div className="lg:col-span-2 space-y-6">
          {/* Part 1 or Part 3 Conversation Interface */}
          {(activePart === 1 || activePart === 3) && (
            <div className="rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm flex flex-col h-[520px]">
              {/* Examiner Banner */}
              <div className="p-4 border-b border-slate-200 dark:border-[#273B5C] flex items-center justify-between bg-slate-50 dark:bg-[#101827] rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#477BFA] text-white flex items-center justify-center font-bold">
                      EX
                    </div>
                    {isSpeakingAudio && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#22C58B] ring-2 ring-white dark:ring-[#101827] animate-ping" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Examiner Alistair</h4>
                    <p className="text-[11px] text-slate-400">
                      {isSpeakingAudio ? 'Speaking aloud...' : 'Listening to candidate'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const lastEx = [...conversation].reverse().find((c) => c.sender === 'examiner');
                      if (lastEx) speakText(lastEx.text);
                    }}
                    title="Repeat Examiner Question"
                    className="p-2 rounded-lg bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-[#A4B1C4] hover:text-[#477BFA] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (conversation.length > 2) {
                        triggerEvaluation(conversation.map((c) => `${c.sender}: ${c.text}`).join('\n\n'));
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#22C58B] hover:bg-[#1eb37d] text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Complete & Evaluate
                  </button>
                </div>
              </div>

              {/* Chat Log */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {conversation.map((c, i) => (
                  <div
                    key={i}
                    className={`flex ${c.sender === 'examiner' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                        c.sender === 'examiner'
                          ? 'bg-slate-100 dark:bg-[#101827] text-slate-900 dark:text-[#F4F7FC] rounded-tl-xs border border-slate-200 dark:border-[#273B5C]'
                          : 'bg-[#477BFA] text-white rounded-tr-xs shadow-xs'
                      }`}
                    >
                      <span className="text-[10px] font-bold block mb-1 opacity-75">
                        {c.sender === 'examiner' ? 'Examiner' : 'You (Candidate)'}
                      </span>
                      {c.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input & Mic Bar */}
              <div className="p-3 border-t border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#17243A] rounded-b-2xl">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (isRecording) stopSpeechRecognition();
                      else startSpeechRecognition();
                    }}
                    className={`p-3 rounded-xl transition-all cursor-pointer ${
                      isRecording
                        ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-500/30'
                        : 'bg-slate-100 dark:bg-[#101827] text-slate-700 dark:text-slate-300 hover:bg-[#477BFA] hover:text-white'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  <input
                    type="text"
                    value={studentInputText}
                    onChange={(e) => setStudentInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleStudentSubmit()}
                    placeholder={isRecording ? 'Listening to your speech... (or type here)' : 'Speak via microphone or type your response...'}
                    className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                  />

                  <button
                    onClick={handleStudentSubmit}
                    disabled={!studentInputText.trim()}
                    className="p-3 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] disabled:opacity-40 text-white cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Part 2 Cue Card Arena */}
          {activePart === 2 && (
            <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-6">
              {/* Cue Card */}
              <div className="p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#101827] border-2 border-dashed border-[#477BFA]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#477BFA] uppercase tracking-wider">Candidate Cue Card</span>
                  <div className="flex items-center gap-2">
                    {part2Phase === 'preparing' && (
                      <span className="text-xs font-bold text-[#F5A623] flex items-center gap-1">
                        <Clock className="w-4 h-4 animate-spin" />
                        Prep Time: {prepTimeRemaining}s
                      </span>
                    )}
                    {part2Phase === 'speaking' && (
                      <span className="text-xs font-bold text-[#22C58B] flex items-center gap-1">
                        <Mic className="w-4 h-4 animate-pulse" />
                        Speaking: {speakingTimeRemaining}s
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {currentSet.part2.cueCard?.topic}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">You should say:</p>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {currentSet.part2.cueCard?.bulletPoints.map((bp, i) => (
                    <li key={i}>{bp}</li>
                  ))}
                </ul>
              </div>

              {/* 1-Minute Prep Scratchpad */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Preparation Scratchpad (Notes will not be penalized)
                </label>
                <textarea
                  value={scratchpadNotes}
                  onChange={(e) => setScratchpadNotes(e.target.value)}
                  placeholder="Jot down bullet points, key collocations, and transition phrases here during your 1-minute prep time..."
                  rows={3}
                  className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                />
              </div>

              {/* Continuous Speaking Transcript */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Your Continuous 2-Minute Speech
                  </label>
                  <button
                    onClick={() => {
                      if (isRecording) stopSpeechRecognition();
                      else startSpeechRecognition();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-[#477BFA] text-white'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{isRecording ? 'Stop Recording' : 'Start Speaking'}</span>
                  </button>
                </div>

                <textarea
                  value={studentInputText}
                  onChange={(e) => setStudentInputText(e.target.value)}
                  placeholder="Your speech transcript will populate here automatically as you talk into the microphone. You can also edit or paste text..."
                  rows={5}
                  className="w-full p-3.5 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA] leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={startPart2}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-[#273B5C] text-xs font-semibold text-slate-600 dark:text-[#A4B1C4] hover:bg-slate-100 dark:hover:bg-[#101827] flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart Part 2 Timer
                </button>

                <button
                  onClick={() => triggerEvaluation(studentInputText)}
                  disabled={!studentInputText.trim() || isEvaluating}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white text-xs font-bold shadow-md shadow-[#477BFA]/25 flex items-center gap-2 cursor-pointer disabled:opacity-40"
                >
                  {isEvaluating ? (
                    <span>Evaluating Speech...</span>
                  ) : (
                    <>
                      <span>Evaluate Part 2 Response</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Official Evaluation Diagnostic Report */}
        <div className="space-y-6">
          {evaluation ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#273B5C]">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Speaking Diagnostic</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Official Band Rubric</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#22C58B]">Band {evaluation.estimated_band.toFixed(1)}</span>
                </div>
              </div>

              {/* 4 Criteria Scores */}
              <div className="space-y-3">
                {[
                  { label: 'Fluency & Coherence', data: evaluation.criteria.fluency_coherence },
                  { label: 'Lexical Resource', data: evaluation.criteria.lexical_resource },
                  { label: 'Grammatical Range', data: evaluation.criteria.grammatical_range_accuracy },
                  { label: 'Pronunciation (Approximation)', data: evaluation.criteria.pronunciation },
                ].map((crit, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/60 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{crit.label}</span>
                      <span className="font-extrabold text-[#477BFA]">Band {crit.data?.band?.toFixed(1) || '6.5'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                      {crit.data?.feedback}
                    </p>
                  </div>
                ))}
              </div>

              {/* Strengths & Recommendations */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-[#22C58B] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Strengths Identified:
                </span>
                <ul className="text-[11px] text-slate-600 dark:text-[#A4B1C4] list-disc list-inside space-y-1">
                  {evaluation.strengths.slice(0, 2).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1C2B45] border border-[#36C6D9]/30 text-xs">
                <span className="text-[10px] font-bold text-[#36C6D9] uppercase tracking-wide block mb-1">
                  Band 8.5+ Model Excerpt:
                </span>
                <p className="text-[11px] text-slate-300 italic">
                  "{evaluation.sample_high_scoring_response}"
                </p>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-sm text-center py-12">
              <Mic className="w-10 h-10 text-slate-400 mx-auto mb-3 opacity-60" />
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">No Assessment Yet</h4>
              <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1 max-w-xs mx-auto">
                Speak with Examiner Alistair in Part 1 or record your continuous 2-minute Part 2 cue card to generate official diagnostic feedback.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
