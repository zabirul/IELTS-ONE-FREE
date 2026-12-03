import React from 'react';
import { Shield, BookOpen, Sparkles, HelpCircle, ArrowLeft } from 'lucide-react';

interface PublicInfoViewProps {
  page: 'about' | 'features' | 'faq' | 'privacy' | 'terms';
  onBack: () => void;
}

export const PublicInfoView: React.FC<PublicInfoViewProps> = ({ page, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in text-slate-800 dark:text-slate-200">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#477BFA] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Application</span>
      </button>

      {page === 'about' && (
        <div className="space-y-6">
          <div className="pb-4 border-b border-slate-200 dark:border-[#273B5C]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">Our Mission</span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mt-1">About IELTS ONE</h1>
            <p className="text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
              One Platform. Four Skills. Your IELTS Journey.
            </p>
          </div>

          <div className="prose dark:prose-invert text-xs sm:text-sm leading-relaxed space-y-4">
            <p>
              IELTS ONE was founded on an uncompromising principle: every ambitious student and healthcare professional worldwide deserves access to high-caliber IELTS preparation without incurring burdensome subscription fees.
            </p>
            <p>
              Traditional language preparation courses routinely charge between $200 and $500 for a few weeks of access, leaving self-studying candidates with inadequate feedback on their essays and speaking practice. IELTS ONE changes this paradigm by integrating modern AI evaluation models with authentic examination simulation tools.
            </p>
            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Core Product Principles</h3>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Zero Paywalls for Core Drills:</strong> Access full reading, listening, writing evaluation, and speaking examiner simulations without a credit card.</li>
              <li><strong>Original Educational Content:</strong> All practice materials are created independently to prevent copyright infringement while mirroring official test criteria.</li>
              <li><strong>Objective Diagnostic Feedback:</strong> Scores are transparently grounded in the official Cambridge / IDP 4-criteria rubrics.</li>
            </ul>
          </div>
        </div>
      )}

      {page === 'privacy' && (
        <div className="space-y-6">
          <div className="pb-4 border-b border-slate-200 dark:border-[#273B5C]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#22C58B]">Data Privacy</span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mt-1">Privacy Policy</h1>
            <p className="text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
              Transparent data protection standards for your essays, speech transcripts, and examination records.
            </p>
          </div>

          <div className="text-xs sm:text-sm leading-relaxed space-y-4 text-slate-600 dark:text-slate-300">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">1. Audio Recordings & Voice Processing</h3>
            <p>
              Voice interaction in the AI Speaking module occurs using browser-level Web Speech and Web Audio APIs. Microphone audio is recorded solely during active practice turns with your explicit browser permission. Audio recordings are never retained indefinitely or shared with commercial advertising brokers.
            </p>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white">2. AI Evaluation & API Security</h3>
            <p>
              When you submit essays or speaking transcripts for evaluation, the text is processed securely through server-side proxy endpoints. Sensitive API credentials are never exposed to browser bundles or client-side storage.
            </p>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white">3. Local Data Ownership</h3>
            <p>
              Your study tasks, custom vocabulary lists, and practice attempt history are persisted securely in your local environment. You may export or permanently delete your stored data at any time via Settings.
            </p>
          </div>
        </div>
      )}

      {page === 'terms' && (
        <div className="space-y-6">
          <div className="pb-4 border-b border-slate-200 dark:border-[#273B5C]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">Legal Disclosures</span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mt-1">Terms of Service</h1>
            <p className="text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
              Educational disclaimer and terms of platform use.
            </p>
          </div>

          <div className="text-xs sm:text-sm leading-relaxed space-y-4 text-slate-600 dark:text-slate-300">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">1. Trademark Disclaimer</h3>
            <p>
              IELTS® is a registered trademark of the University of Cambridge, the British Council, and IDP Education Australia. IELTS ONE is an independent educational product and is not affiliated with, endorsed by, or sponsored by Cambridge University Press & Assessment, the British Council, or IDP.
            </p>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white">2. Score Estimates</h3>
            <p>
              All band scores generated by the AI Writing Evaluator, AI Speaking Examiner, and Mock Examination simulators are diagnostic estimates designed for study guidance. They do not constitute official certified language credentials.
            </p>
          </div>
        </div>
      )}

      {(page === 'features' || page === 'faq') && (
        <div className="space-y-6">
          <div className="pb-4 border-b border-slate-200 dark:border-[#273B5C]">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">
              {page === 'features' ? 'Platform Features Overview' : 'Frequently Asked Questions'}
            </h1>
          </div>
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C]">
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">Four Skill Modular Simulators</h4>
              <p className="text-slate-500 dark:text-[#A4B1C4]">
                Listening (4 sections with British/US/Australian accents), Reading (split desktop two-panel view with highlighter), Writing (Task 1 & Task 2 evaluator), Speaking (examiner voice dialogue with Parts 1-3).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C]">
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">AI Weakness Hunter</h4>
              <p className="text-slate-500 dark:text-[#A4B1C4]">
                Automatically aggregates your errors from real test history and provides targeted practice drills to address vulnerable areas before test day.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
