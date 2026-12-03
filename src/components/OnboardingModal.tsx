import React, { useState } from 'react';
import { X, Check, Target, Calendar, Clock, Award, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { UserProfile, ExamType } from '../types';
import { UserService } from '../services/userService';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onComplete: (updated: UserProfile) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onComplete,
}) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(currentUser.name || '');
  const [examType, setExamType] = useState<ExamType>(currentUser.examType || 'academic');
  const [targetBand, setTargetBand] = useState<number>(currentUser.targetBand || 7.5);
  const [listeningTarget, setListeningTarget] = useState<number>(currentUser.targetSkills?.listening || 8.0);
  const [readingTarget, setReadingTarget] = useState<number>(currentUser.targetSkills?.reading || 8.0);
  const [writingTarget, setWritingTarget] = useState<number>(currentUser.targetSkills?.writing || 7.0);
  const [speakingTarget, setSpeakingTarget] = useState<number>(currentUser.targetSkills?.speaking || 7.5);
  const [currentLevel, setCurrentLevel] = useState(currentUser.currentLevel || 'Intermediate (B2)');
  const [examDate, setExamDate] = useState(currentUser.examDate || '');
  const [dailyMinutes, setDailyMinutes] = useState(currentUser.dailyStudyMinutes || 60);
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleFinish = async () => {
    setSaving(true);
    const updated: UserProfile = {
      ...currentUser,
      name: name.trim() || currentUser.name || 'IELTS Candidate',
      examType,
      targetBand,
      targetSkills: {
        listening: listeningTarget,
        reading: readingTarget,
        writing: writingTarget,
        speaking: speakingTarget,
      },
      currentLevel,
      examDate,
      dailyStudyMinutes: dailyMinutes,
      onboarded: true,
    };

    try {
      if (currentUser.id) {
        await UserService.updateUserProfile(currentUser.id, updated);
      }
      onComplete(updated);
      onClose();
    } catch (e) {
      console.error('Failed to save onboarding to Firestore:', e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === s
                    ? 'bg-[#477BFA] text-white ring-4 ring-[#477BFA]/20'
                    : step > s
                    ? 'bg-[#22C58B] text-white'
                    : 'bg-slate-100 dark:bg-[#101827] text-slate-400'
                }`}
              >
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded-full ${
                    step > s ? 'bg-[#22C58B]' : 'bg-slate-200 dark:bg-[#273B5C]'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Exam Type & Name */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-[#477BFA]" />
                Choose Your IELTS Examination Track
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1">
                Customize your practice material according to university admission or immigration requirements.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Your Preferred Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                placeholder="e.g. Alex Morgan"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div
                onClick={() => setExamType('academic')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  examType === 'academic'
                    ? 'border-[#477BFA] bg-[#477BFA]/10'
                    : 'border-slate-200 dark:border-[#273B5C] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">IELTS Academic</span>
                  {examType === 'academic' && <Check className="w-4 h-4 text-[#477BFA]" />}
                </div>
                <p className="text-xs text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                  For undergraduate and postgraduate university degrees, professional registrations (medicine, engineering).
                </p>
              </div>

              <div
                onClick={() => setExamType('general')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  examType === 'general'
                    ? 'border-[#36C6D9] bg-[#36C6D9]/10'
                    : 'border-slate-200 dark:border-[#273B5C] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">IELTS General Training</span>
                  {examType === 'general' && <Check className="w-4 h-4 text-[#36C6D9]" />}
                </div>
                <p className="text-xs text-slate-500 dark:text-[#A4B1C4] leading-relaxed">
                  For migration to the UK, Canada, Australia, New Zealand, work permits, and secondary education.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Target Band Scores */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-[#477BFA]" />
                Define Your Target Band Scores
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1">
                We adjust the AI evaluation difficulty and study recommendation threshold accordingly.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C] text-center">
              <span className="text-xs text-slate-500 dark:text-[#A4B1C4] font-medium">Target Overall Band</span>
              <div className="text-4xl font-black text-[#477BFA] dark:text-[#36C6D9] my-1">
                Band {targetBand.toFixed(1)}
              </div>
              <input
                type="range"
                min="5.0"
                max="9.0"
                step="0.5"
                value={targetBand}
                onChange={(e) => setTargetBand(parseFloat(e.target.value))}
                className="w-full accent-[#477BFA] mt-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 px-1 mt-1 font-mono">
                <span>Band 5.0</span>
                <span>Band 7.0 (Proficient)</span>
                <span>Band 8.0</span>
                <span>Band 9.0 (Expert)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: 'Listening', val: listeningTarget, set: setListeningTarget },
                { label: 'Reading', val: readingTarget, set: setReadingTarget },
                { label: 'Writing', val: writingTarget, set: setWritingTarget },
                { label: 'Speaking', val: speakingTarget, set: setSpeakingTarget },
              ].map((item) => (
                <div key={item.label} className="p-2.5 rounded-lg border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827]">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">{item.label}</span>
                  <select
                    value={item.val}
                    onChange={(e) => item.set(parseFloat(e.target.value))}
                    className="w-full mt-1 text-xs font-bold bg-transparent text-slate-900 dark:text-white border-0 focus:outline-none cursor-pointer"
                  >
                    {[6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0].map((b) => (
                      <option key={b} value={b} className="bg-white dark:bg-[#17243A]">
                        Band {b}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Current Level & Exam Date */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#477BFA]" />
                Timeline & Current English Foundation
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1">
                Helps calculate your countdown and study pacing.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Current Estimated English Proficiency
              </label>
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              >
                <option value="Intermediate (B1) — Approx Band 5.0 - 5.5">Intermediate (B1) — Approx Band 5.0 - 5.5</option>
                <option value="Upper-Intermediate (B2) — Approx Band 6.0 - 6.5">Upper-Intermediate (B2) — Approx Band 6.0 - 6.5</option>
                <option value="Advanced (C1) — Approx Band 7.0 - 8.0">Advanced (C1) — Approx Band 7.0 - 8.0</option>
                <option value="Proficient (C2) — Approx Band 8.5 - 9.0">Proficient (C2) — Approx Band 8.5 - 9.0</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Intended Examination Date (Optional)
              </label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                You can update or remove this exam date anytime in Settings.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Daily Commitment */}
        {step === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#477BFA]" />
                Daily Practice Commitment
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1">
                Consistency is key. How many minutes can you dedicate each day?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { mins: 30, label: 'Casual', desc: '1 skill practice or vocabulary flashcards daily' },
                { mins: 45, label: 'Balanced', desc: '1 reading passage + speaking drill' },
                { mins: 60, label: 'Recommended', desc: '1 writing essay + 2 listening sections' },
                { mins: 90, label: 'Intensive', desc: 'Full section tests & weakness diagnostic' },
              ].map((item) => (
                <div
                  key={item.mins}
                  onClick={() => setDailyMinutes(item.mins)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    dailyMinutes === item.mins
                      ? 'border-[#477BFA] bg-[#477BFA]/10'
                      : 'border-slate-200 dark:border-[#273B5C] hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{item.mins} Mins/Day</span>
                    {dailyMinutes === item.mins && <Check className="w-4 h-4 text-[#477BFA]" />}
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#477BFA] tracking-wide block">{item.label}</span>
                  <p className="text-[11px] text-slate-500 dark:text-[#A4B1C4] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100 dark:border-[#273B5C]">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-[#A4B1C4] hover:bg-slate-100 dark:hover:bg-[#101827] flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2 text-xs font-semibold rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white flex items-center gap-1.5 shadow-md shadow-[#477BFA]/20 cursor-pointer"
            >
              Continue
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={saving}
              className="px-6 py-2.5 text-xs font-bold rounded-xl bg-gradient-to-r from-[#477BFA] to-[#36C6D9] text-white flex items-center gap-1.5 shadow-lg shadow-[#477BFA]/25 cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Goals...</span>
                </>
              ) : (
                <>
                  <span>Save Goals & Start IELTS ONE</span>
                  <Check className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
