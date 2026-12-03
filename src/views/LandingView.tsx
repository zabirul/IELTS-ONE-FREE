import React, { useState } from 'react';
import {
  Mic,
  PenTool,
  BookOpen,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Clock,
  Target,
  BarChart3,
  HelpCircle,
  Play,
  FileText,
  Volume2,
} from 'lucide-react';
import { ThemeMode } from '../types';

interface LandingViewProps {
  onStartFree: () => void;
  onExploreFeatures: () => void;
  onNavigate: (view: string) => void;
  theme: ThemeMode;
}

export const LandingView: React.FC<LandingViewProps> = ({
  onStartFree,
  onNavigate,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [demoSpeakingPlaying, setDemoSpeakingPlaying] = useState(false);
  const [demoWritingTab, setDemoWritingTab] = useState<'sample' | 'evaluation'>('evaluation');

  const faqs = [
    {
      q: 'Is IELTS ONE truly free to use without a credit card?',
      a: 'Yes. Core preparation across Listening, Reading, Writing, and Speaking is available without a paid student subscription. We use free-first architecture and transparent server-side AI evaluation so candidates worldwide can prepare equitably.',
    },
    {
      q: 'Does IELTS ONE support both Academic and General Training?',
      a: 'Yes. You can switch between Academic (data charts, scientific passages, academic essays) and General Training (formal/semi-formal letters, workplace notices, everyday general reading) at any time.',
    },
    {
      q: 'How does the AI Speaking Examiner evaluate candidates?',
      a: 'The Speaking module provides real-time voice interaction, audio recording, and automated speech-to-text transcription. The responses are evaluated against the four official IELTS dimensions: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation.',
    },
    {
      q: 'Are the Reading and Listening band calculations accurate?',
      a: 'Yes. We implement official raw-score-to-band conversion tables, maintaining separate conversion scales for Academic Reading and General Training Reading according to official British Council / IDP scoring norms.',
    },
    {
      q: 'Can I take a complete timed full mock examination?',
      a: 'Yes. The Full Mock Exam simulator runs all four modules in official sequence with timers, autosave state recovery, and consolidated final band report.',
    },
  ];

  const handlePlayDemoAudio = () => {
    if ('speechSynthesis' in window) {
      if (demoSpeakingPlaying) {
        window.speechSynthesis.cancel();
        setDemoSpeakingPlaying(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(
        "Welcome to the IELTS Speaking test. In this first part, I would like to ask you some questions about your daily routine. What time of day do you feel most productive and why?"
      );
      utterance.rate = 0.95;
      utterance.onend = () => setDemoSpeakingPlaying(false);
      utterance.onerror = () => setDemoSpeakingPlaying(false);
      window.speechSynthesis.speak(utterance);
      setDemoSpeakingPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#101827] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-[#273B5C]/60">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(71,123,250,0.18),rgba(255,255,255,0))] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17243A] border border-[#273B5C] text-xs font-semibold text-[#36C6D9] mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#477BFA]" />
            <span>AI-Powered IELTS Ecosystem & Mock Examination Suite</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
            Your Entire IELTS Preparation.{' '}
            <span className="bg-gradient-to-r from-[#477BFA] via-[#36C6D9] to-[#22C58B] bg-clip-text text-transparent">
              One Intelligent Platform.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base lg:text-lg text-[#A4B1C4] max-w-2xl mx-auto leading-relaxed">
            Practice Listening, Reading, Writing and Speaking with AI-powered feedback, realistic mock examinations and a personalized learning experience. Start preparing without a subscription.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartFree}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white font-bold text-sm shadow-xl shadow-[#477BFA]/25 flex items-center justify-center gap-2 group cursor-pointer transition-all"
            >
              <span>Start Preparing Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('skill-cards');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#17243A] hover:bg-[#1C2B45] text-[#F4F7FC] border border-[#273B5C] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              Explore Features
            </button>
          </div>

          {/* Key Value Badges */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            {[
              { title: '100% Free Core Access', desc: 'No paywalls for student drills' },
              { title: 'Academic & General', desc: 'Both modules fully supported' },
              { title: 'Official Band Rubrics', desc: '4-criteria writing & speaking' },
              { title: 'Real Test Timers', desc: 'Strict & learning exam modes' },
            ].map((badge, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#17243A]/80 border border-[#273B5C]/70">
                <div className="flex items-center gap-1.5 text-[#22C58B] mb-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold text-[#F4F7FC]">{badge.title}</span>
                </div>
                <p className="text-[11px] text-[#A4B1C4]">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FOUR IELTS SKILL CARDS */}
      <section id="skill-cards" className="py-20 border-b border-[#273B5C]/60 bg-[#17243A]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Four Skills. Total Mastery.</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Complete Preparation for Every IELTS Module</h2>
            <p className="text-xs sm:text-sm text-[#A4B1C4] mt-2">
              Engineered to meet the rigorous assessment criteria defined by Cambridge Assessment English and IDP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Listening */}
            <div className="p-6 rounded-2xl bg-[#17243A] border border-[#273B5C] hover:border-[#477BFA] transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#477BFA]/15 text-[#477BFA] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Listening Lab</h3>
                <p className="text-xs text-[#A4B1C4] mt-2 leading-relaxed">
                  4 distinct audio sections (dialogues, monologues, academic seminars, lectures). Accurate UK, US, & Australian accents with official note completion and MCQ test formats.
                </p>
                <div className="mt-4 space-y-1.5 text-[11px] text-[#A4B1C4]">
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> 40-item official raw scoring</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Transcript clue highlight</div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('listening')}
                className="mt-6 w-full py-2 px-3 rounded-lg bg-[#101827] hover:bg-[#1C2B45] text-xs font-semibold text-[#477BFA] flex items-center justify-center gap-1.5 border border-[#273B5C] cursor-pointer"
              >
                <span>Launch Listening</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Reading */}
            <div className="p-6 rounded-2xl bg-[#17243A] border border-[#273B5C] hover:border-[#36C6D9] transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#36C6D9]/15 text-[#36C6D9] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Reading Simulator</h3>
                <p className="text-xs text-[#A4B1C4] mt-2 leading-relaxed">
                  Two-panel desktop interface mirroring the computer-delivered test. True/False/Not Given, Yes/No/Not Given, Matching Headings, with verified text evidence.
                </p>
                <div className="mt-4 space-y-1.5 text-[11px] text-[#A4B1C4]">
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Passage text highlighter</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Academic & GT conversion tables</div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('reading')}
                className="mt-6 w-full py-2 px-3 rounded-lg bg-[#101827] hover:bg-[#1C2B45] text-xs font-semibold text-[#36C6D9] flex items-center justify-center gap-1.5 border border-[#273B5C] cursor-pointer"
              >
                <span>Launch Reading</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Writing */}
            <div className="p-6 rounded-2xl bg-[#17243A] border border-[#273B5C] hover:border-[#22C58B] transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#22C58B]/15 text-[#22C58B] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PenTool className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">AI Writing Evaluator</h3>
                <p className="text-xs text-[#A4B1C4] mt-2 leading-relaxed">
                  Academic Task 1 charts and General Training letters alongside Task 2 essays. Official 4-criteria evaluation with sentence rewrites, paragraph feedback, and band 8+ model samples.
                </p>
                <div className="mt-4 space-y-1.5 text-[11px] text-[#A4B1C4]">
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Live word counter & draft autosave</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Line-by-line grammar corrections</div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('writing')}
                className="mt-6 w-full py-2 px-3 rounded-lg bg-[#101827] hover:bg-[#1C2B45] text-xs font-semibold text-[#22C58B] flex items-center justify-center gap-1.5 border border-[#273B5C] cursor-pointer"
              >
                <span>Launch Writing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Speaking */}
            <div className="p-6 rounded-2xl bg-[#17243A] border border-[#273B5C] hover:border-[#F5A623] transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F5A623]/15 text-[#F5A623] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mic className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">AI Speaking Examiner</h3>
                <p className="text-xs text-[#A4B1C4] mt-2 leading-relaxed">
                  Real voice practice covering Parts 1, 2, and 3. Realistic examiner turn-taking, cue card scratchpad, 60s prep countdown, and speech transcription diagnostic.
                </p>
                <div className="mt-4 space-y-1.5 text-[11px] text-[#A4B1C4]">
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Real voice synthesis & audio recording</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#22C58B]" /> Fluency, lexical & grammar rubric</div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('speaking')}
                className="mt-6 w-full py-2 px-3 rounded-lg bg-[#101827] hover:bg-[#1C2B45] text-xs font-semibold text-[#F5A623] flex items-center justify-center gap-1.5 border border-[#273B5C] cursor-pointer"
              >
                <span>Launch Speaking</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI EXAMINER DEMONSTRATION */}
      <section className="py-20 border-b border-[#273B5C]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">Interactive Demonstration</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Experience the AI Speaking Examiner
              </h2>
              <p className="text-xs sm:text-sm text-[#A4B1C4] mt-3 leading-relaxed">
                Test anxiety in the IELTS Speaking interview is often caused by lack of realistic practice. IELTS ONE provides an authentic examiner persona that speaks, listens, and evaluates you without judgment.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#17243A] border border-[#273B5C]">
                  <div className="w-8 h-8 rounded-lg bg-[#477BFA]/20 text-[#477BFA] flex items-center justify-center shrink-0">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Full 3-Part Official Structure</h4>
                    <p className="text-[11px] text-[#A4B1C4] mt-0.5">Part 1 interview, Part 2 timed cue card with notes, and Part 3 abstract two-way dialogue.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#17243A] border border-[#273B5C]">
                  <div className="w-8 h-8 rounded-lg bg-[#36C6D9]/20 text-[#36C6D9] flex items-center justify-center shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Natural Cadence & British/International Accents</h4>
                    <p className="text-[11px] text-[#A4B1C4] mt-0.5">Examiner questions are spoken aloud to train your real-time auditory comprehension.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Examiner Simulation Widget */}
            <div className="p-6 rounded-2xl bg-[#17243A] border border-[#273B5C] shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-[#273B5C]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#477BFA] to-[#36C6D9] flex items-center justify-center font-bold text-white">
                    EX
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Examiner Dr. Alistair Ross</h4>
                    <p className="text-[10px] text-[#22C58B] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C58B] animate-pulse" />
                      Speaking Part 1 Simulation Active
                    </p>
                  </div>
                </div>
                <button
                  onClick={handlePlayDemoAudio}
                  className="px-3 py-1.5 rounded-lg bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Play className={`w-3.5 h-3.5 ${demoSpeakingPlaying ? 'animate-spin' : ''}`} />
                  <span>{demoSpeakingPlaying ? 'Playing Audio...' : 'Hear Examiner'}</span>
                </button>
              </div>

              <div className="my-5 space-y-3">
                <div className="p-3.5 rounded-xl bg-[#101827] border border-[#273B5C] text-xs text-[#F4F7FC]">
                  <span className="text-[10px] font-bold text-[#477BFA] block mb-1">Examiner Question:</span>
                  "What time of day do you feel most productive, and how do you organize your study schedule around that?"
                </div>

                <div className="p-3.5 rounded-xl bg-[#1C2B45] border border-[#477BFA]/40 text-xs text-[#A4B1C4]">
                  <span className="text-[10px] font-bold text-[#36C6D9] block mb-1">Candidate Audio Sample:</span>
                  "To be completely honest, I'm undeniably a morning person. My mental clarity peaks between 7 and 10 AM, so I intentionally allocate my demanding analytical tasks like Academic Reading to early morning hours."
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#101827]/70 border border-[#273B5C] grid grid-cols-4 gap-2 text-center">
                <div>
                  <span className="text-[10px] text-[#A4B1C4] block">Fluency</span>
                  <span className="text-xs font-bold text-[#22C58B]">Band 8.0</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A4B1C4] block">Lexical</span>
                  <span className="text-xs font-bold text-[#22C58B]">Band 7.5</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A4B1C4] block">Grammar</span>
                  <span className="text-xs font-bold text-[#22C58B]">Band 7.5</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A4B1C4] block">Pronunciation</span>
                  <span className="text-xs font-bold text-[#22C58B]">Band 8.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WRITING EVALUATION DEMONSTRATION */}
      <section className="py-20 border-b border-[#273B5C]/60 bg-[#17243A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#22C58B]">No Generic Scores</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Deep Diagnostic Feedback for Every Essay
            </h2>
            <p className="text-xs sm:text-sm text-[#A4B1C4] mt-2">
              Most platforms only give a vague single number. IELTS ONE analyzes your Task Response, Cohesion, Lexical precision, and Grammatical syntax sentence by sentence.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl bg-[#17243A] border border-[#273B5C] overflow-hidden shadow-2xl">
            <div className="flex border-b border-[#273B5C]">
              <button
                onClick={() => setDemoWritingTab('sample')}
                className={`flex-1 py-3 text-xs font-bold transition-colors cursor-pointer ${
                  demoWritingTab === 'sample' ? 'bg-[#101827] text-[#477BFA] border-b-2 border-[#477BFA]' : 'text-[#A4B1C4]'
                }`}
              >
                Sample Task 2 Essay
              </button>
              <button
                onClick={() => setDemoWritingTab('evaluation')}
                className={`flex-1 py-3 text-xs font-bold transition-colors cursor-pointer ${
                  demoWritingTab === 'evaluation' ? 'bg-[#101827] text-[#22C58B] border-b-2 border-[#22C58B]' : 'text-[#A4B1C4]'
                }`}
              >
                AI Diagnostic Report (Band 7.5)
              </button>
            </div>

            <div className="p-6">
              {demoWritingTab === 'sample' ? (
                <div className="space-y-3 text-xs text-[#A4B1C4] leading-relaxed">
                  <div className="p-3 rounded-lg bg-[#101827] text-[#F4F7FC] border border-[#273B5C]">
                    <span className="font-bold text-[#477BFA]">Prompt:</span> Should governments invest heavily in space exploration or prioritize immediate domestic challenges?
                  </div>
                  <p>
                    Whether astronomical research warrants colossal national expenditure remains a fiercely debated conundrum. While sceptics contend that addressing pressing terrestrial woes such as poverty and ecological degradation should supersede cosmic curiosity, I firmly believe that space exploration delivers indispensable secondary innovations that ultimately accelerate solutions to our planet's most acute challenges.
                  </p>
                  <p>
                    Advocates of reallocating space budgets to domestic welfare present a compelling argument centered on immediacy. In countless developing and developed jurisdictions, public healthcare infrastructure and affordable housing deficits remain critically underfunded...
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[#101827] border border-[#273B5C]">
                    <div>
                      <span className="text-[11px] text-[#A4B1C4]">Estimated Overall Writing Score</span>
                      <div className="text-2xl font-black text-[#22C58B]">Band 7.5</div>
                    </div>
                    <div className="flex gap-4 text-right">
                      <div>
                        <span className="text-[10px] text-[#A4B1C4]">Task Response</span>
                        <div className="text-xs font-bold text-white">7.5</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A4B1C4]">Coherence</span>
                        <div className="text-xs font-bold text-white">8.0</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A4B1C4]">Lexical</span>
                        <div className="text-xs font-bold text-white">7.5</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A4B1C4]">Grammar</span>
                        <div className="text-xs font-bold text-white">7.0</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#1C2B45] border border-[#273B5C] text-xs">
                    <span className="font-bold text-[#36C6D9] block mb-1">Sentence-Level Upgrade Recommendation:</span>
                    <p className="text-red-300 line-through">"So governments should spend money on healthcare first."</p>
                    <p className="text-[#22C58B] mt-1 font-medium">"Consequently, policymakers are advised to prioritize capital allocation toward municipal healthcare infrastructure."</p>
                    <p className="text-[10px] text-[#A4B1C4] mt-1">Reason: Shifts conversational phrasing into high-band academic register.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MOCK EXAMINATION PREVIEW */}
      <section className="py-20 border-b border-[#273B5C]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Simulated Examination Conditions</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Full Computer-Delivered IELTS Simulation</h2>
            <p className="text-xs sm:text-sm text-[#A4B1C4] mt-2">
              Experience the full 2 hour 45 minute exam sequence. Master time management before test day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Listening', time: '30 Mins', desc: '4 recorded audio sections with answer transfer handling.' },
              { step: '2', title: 'Reading', time: '60 Mins', desc: '3 long academic or GT passages with real timer and review flags.' },
              { step: '3', title: 'Writing', time: '60 Mins', desc: 'Task 1 visual summary and Task 2 argumentative essay.' },
              { step: '4', title: 'Speaking', time: '11-14 Mins', desc: 'Examiner interview, 2-minute cue card, and discussion.' },
            ].map((phase) => (
              <div key={phase.step} className="p-5 rounded-xl bg-[#17243A] border border-[#273B5C] relative">
                <div className="w-7 h-7 rounded-full bg-[#477BFA] text-white font-bold text-xs flex items-center justify-center mb-3">
                  {phase.step}
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold text-white">{phase.title}</h4>
                  <span className="text-[11px] font-mono text-[#36C6D9]">{phase.time}</span>
                </div>
                <p className="text-xs text-[#A4B1C4] leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('mock-exam')}
              className="px-7 py-3 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-lg shadow-[#477BFA]/20 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Take Full Mock Diagnostic</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHY IELTS ONE - COMPARISON TABLE */}
      <section className="py-20 border-b border-[#273B5C]/60 bg-[#17243A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">Transparent Comparison</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Why Students Worldwide Choose IELTS ONE</h2>
            <p className="text-xs sm:text-sm text-[#A4B1C4] mt-2">
              Democratizing high-tier exam preparation without recurring subscription barriers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto rounded-2xl bg-[#17243A] border border-[#273B5C] overflow-hidden shadow-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#101827] text-slate-300 border-b border-[#273B5C]">
                <tr>
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold text-[#36C6D9]">IELTS ONE</th>
                  <th className="p-4 font-bold text-slate-400">Traditional Test Courses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#273B5C]/60">
                <tr>
                  <td className="p-4 font-medium text-white">Student Subscription Cost</td>
                  <td className="p-4 text-[#22C58B] font-bold">Free Core Access</td>
                  <td className="p-4 text-red-400">$180 – $350 / month</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Speaking Examiner Practice</td>
                  <td className="p-4 text-[#22C58B] font-bold">24/7 AI Voice Simulation</td>
                  <td className="p-4 text-slate-400">Limited (1-2 tutor sessions)</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Writing Task Evaluation</td>
                  <td className="p-4 text-[#22C58B] font-bold">Instant 4-criteria diagnostic</td>
                  <td className="p-4 text-slate-400">3-5 days manual marking wait</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Reading & Listening Marking</td>
                  <td className="p-4 text-[#22C58B] font-bold">Automatic with quote evidence</td>
                  <td className="p-4 text-slate-400">Answer key only</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Weakness Hunter & Planner</td>
                  <td className="p-4 text-[#22C58B] font-bold">Algorithmic error detection</td>
                  <td className="p-4 text-slate-400">Static textbook syllabus</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 border-b border-[#273B5C]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#36C6D9]">Got Questions?</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#17243A] border border-[#273B5C] overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left font-bold text-xs sm:text-sm text-white flex items-center justify-between cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className="w-4 h-4 text-[#477BFA] shrink-0" />
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-[#A4B1C4] leading-relaxed border-t border-[#273B5C]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="py-20 relative overflow-hidden text-center bg-gradient-to-b from-[#101827] to-[#17243A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Start Your Journey Toward Band 8.0 Today
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#A4B1C4] max-w-xl mx-auto leading-relaxed">
            No credit card. No paywalled timers. Just comprehensive, rigorous IELTS preparation with AI-powered diagnostics.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartFree}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white font-extrabold text-sm shadow-xl shadow-[#477BFA]/30 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Start Preparing Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="py-12 border-t border-[#273B5C]/60 bg-[#101827] text-xs text-[#A4B1C4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl p-1 bg-white/5 dark:bg-[#101827] border border-slate-200/80 dark:border-[#273B5C]/80 shadow-xs flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="IELTS ONE Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">IELTS ONE</p>
              <p className="text-[11px] text-slate-500">One Platform. Four Skills. Your IELTS Journey.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">About</button>
            <button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">Features</button>
            <button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors cursor-pointer">FAQ</button>
            <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</button>
          </div>

          <p className="text-[11px] text-slate-500 text-center md:text-right">
            IELTS ONE is an independent educational platform.
          </p>
        </div>
      </footer>
    </div>
  );
};
