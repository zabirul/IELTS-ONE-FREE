import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  AlertTriangle,
  ExternalLink,
  Settings as SettingsIcon,
} from 'lucide-react';
import { AuthService } from '../services/authService';
import { parseAuthError, AuthErrorInfo } from '../lib/auth';
import { ExamType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (isNewUser?: boolean) => void;
  initialMode?: 'login' | 'register' | 'forgot';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialMode = 'register',
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [examType, setExamType] = useState<ExamType>('academic');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<AuthErrorInfo | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
      setSuccessMsg('');
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const setValidationError = (message: string) => {
    setError({
      code: 'validation/invalid-input',
      stage: 'validation',
      message,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg('');

    if (mode === 'forgot') {
      if (!email.includes('@')) {
        setValidationError('Please enter a valid email address.');
        return;
      }
      setLoading(true);
      try {
        await AuthService.resetPassword(email.trim());
        setSuccessMsg('Password reset instructions have been dispatched to your email.');
        setTimeout(() => {
          setMode('login');
          setSuccessMsg('');
        }, 4000);
      } catch (err: any) {
        setError(parseAuthError(err));
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!email || !password) {
      setValidationError('Please provide all required fields.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setValidationError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setValidationError('Password must contain at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('Passwords do not match.');
        return;
      }
      if (!acceptTerms) {
        setValidationError('Please accept the Terms of Service and Privacy Policy.');
        return;
      }

      setLoading(true);
      try {
        await AuthService.register(name.trim(), email.trim(), password, examType);
        onSuccess(true);
        onClose();
      } catch (err: any) {
        setError(parseAuthError(err));
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(true);
      try {
        await AuthService.login(email.trim(), password);
        onSuccess(false);
        onClose();
      } catch (err: any) {
        setError(parseAuthError(err));
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await AuthService.loginWithGoogle();
      onSuccess(false);
      onClose();
    } catch (err: any) {
      setError(parseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 sm:p-7 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl p-1 bg-white/5 dark:bg-[#101827] border border-slate-200/80 dark:border-[#273B5C]/80 shadow-lg shadow-[#477BFA]/15 flex items-center justify-center mx-auto mb-3">
            <img src="/logo.png" alt="IELTS ONE Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {mode === 'login' && 'Sign In to IELTS ONE'}
            {mode === 'register' && 'Create Your IELTS Account'}
            {mode === 'forgot' && 'Reset Your Password'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#A4B1C4] mt-1">
            {mode === 'register' && 'Real persistent progress tracking. Free for all students.'}
            {mode === 'login' && 'Access your private mock examinations and study plans.'}
            {mode === 'forgot' && 'Enter your email to receive recovery instructions.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 space-y-2">
            <div
              className={`p-3.5 rounded-xl border text-xs font-medium ${
                error.isFirebaseConsoleActionRequired
                  ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200'
                  : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {error.isFirebaseConsoleActionRequired ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 space-y-1">
                  <div className="font-semibold text-[13px] leading-tight">
                    {error.isFirebaseConsoleActionRequired
                      ? 'Firebase Configuration Required'
                      : error.stage === 'profile_creation'
                      ? 'Database Setup Issue'
                      : 'Authentication Failed'}
                  </div>
                  <p className="text-xs leading-relaxed opacity-95">{error.message}</p>

                  {/* Metadata / Error Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-black/10 dark:bg-white/10">
                      Code: {error.code}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] uppercase font-semibold tracking-wider bg-black/10 dark:bg-white/10">
                      Stage: {error.stage}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action: Firebase Console Step-by-Step Guide */}
              {error.isFirebaseConsoleActionRequired && error.consoleUrl && (
                <div className="mt-3 pt-2.5 border-t border-amber-200 dark:border-amber-800/60 space-y-2">
                  <div className="text-[11px] font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <SettingsIcon className="w-3.5 h-3.5" />
                    <span>How to enable in Firebase Console:</span>
                  </div>
                  <ol className="text-[11px] list-decimal list-inside space-y-1 text-amber-800 dark:text-amber-300 pl-1">
                    <li>Open Firebase Console via the button below</li>
                    <li>Click <strong>Email/Password</strong> under Sign-in providers</li>
                    <li>Toggle the <strong>Enable</strong> switch to ON and click <strong>Save</strong></li>
                  </ol>
                  <div className="pt-1 flex items-center gap-2">
                    <a
                      href={error.consoleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
                    >
                      <span>Open Firebase Console</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* Action: Quick Switch to Login */}
              {error.actionType === 'switch_to_login' && (
                <div className="mt-2 pt-2 border-t border-red-200 dark:border-red-900/50">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#477BFA] dark:text-[#36C6D9] hover:underline cursor-pointer"
                  >
                    <span>Click here to sign in with this email instead →</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Google Sign-In Button */}
        {mode !== 'forgot' && (
          <div className="mb-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] hover:bg-slate-50 dark:hover:bg-[#1C2B45] text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-xs disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-[#273B5C]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white dark:bg-[#17243A] text-slate-400">or continue with email</span>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maya Chen"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="candidate@example.com"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Target IELTS Module
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setExamType('academic')}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border cursor-pointer transition-colors ${
                      examType === 'academic'
                        ? 'border-[#477BFA] bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9]'
                        : 'border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-[#A4B1C4]'
                    }`}
                  >
                    Academic
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamType('general')}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border cursor-pointer transition-colors ${
                      examType === 'general'
                        ? 'border-[#36C6D9] bg-[#36C6D9]/10 text-[#36C6D9]'
                        : 'border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-[#A4B1C4]'
                    }`}
                  >
                    General Training
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 accent-[#477BFA] cursor-pointer"
                />
                <label htmlFor="acceptTerms" className="text-[11px] text-slate-500 dark:text-[#A4B1C4]">
                  I agree to the Terms of Service and Privacy Policy. My data is stored securely.
                </label>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 mt-2 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-md shadow-[#477BFA]/25 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing with Firebase...</span>
              </>
            ) : (
              <>
                <span>
                  {mode === 'login' && 'Sign In'}
                  {mode === 'register' && 'Create Account & Begin'}
                  {mode === 'forgot' && 'Send Recovery Email'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-[#273B5C] text-center text-xs">
          {mode === 'login' && (
            <div className="space-y-1.5">
              <p className="text-slate-500 dark:text-[#A4B1C4]">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-[#477BFA] dark:text-[#36C6D9] font-bold hover:underline cursor-pointer"
                >
                  Register Free
                </button>
              </p>
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-[11px] cursor-pointer"
              >
                Forgot your password?
              </button>
            </div>
          )}

          {mode === 'register' && (
            <p className="text-slate-500 dark:text-[#A4B1C4]">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-[#477BFA] dark:text-[#36C6D9] font-bold hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </p>
          )}

          {mode === 'forgot' && (
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-[#477BFA] dark:text-[#36C6D9] font-bold hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
