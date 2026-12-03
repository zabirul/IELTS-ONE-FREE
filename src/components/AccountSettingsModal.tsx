import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Mail,
  Shield,
  Key,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Target,
} from 'lucide-react';
import { updateProfile, User as FirebaseUser } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { UserService } from '../services/userService';
import { UserProfile } from '../types';

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  onProfileUpdated: () => Promise<void>;
  onOpenGoals?: () => void;
}

export const AccountSettingsModal: React.FC<AccountSettingsModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  userProfile,
  onProfileUpdated,
  onOpenGoals,
}) => {
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDisplayName(userProfile?.name || currentUser?.displayName || '');
      setPhotoURL(userProfile?.avatar || currentUser?.photoURL || '');
      setSuccessMsg('');
      setErrorMsg('');
    }
  }, [isOpen, userProfile, currentUser]);

  if (!isOpen) return null;

  // Determine provider info
  const providers = currentUser?.providerData || [];
  const isGoogle = providers.some((p) => p.providerId === 'google.com');
  const isPassword = providers.some((p) => p.providerId === 'password');

  // Format account creation date
  let formattedCreationDate = 'Not available';
  if (currentUser?.metadata?.creationTime) {
    try {
      const date = new Date(currentUser.metadata.creationTime);
      formattedCreationDate = date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch (e) {}
  }

  // Format last sign in
  let formattedLastSignIn = 'Active session';
  if (currentUser?.metadata?.lastSignInTime) {
    try {
      const date = new Date(currentUser.metadata.lastSignInTime);
      formattedLastSignIn = date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {}
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setErrorMsg('Display name cannot be empty.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // 1. Update Firebase Auth profile
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: displayName.trim(),
          photoURL: photoURL.trim() || null,
        });
      }

      // 2. Update Firestore profile document
      if (currentUser?.uid) {
        await UserService.updateUserProfile(currentUser.uid, {
          name: displayName.trim(),
          avatar: photoURL.trim() || undefined,
        });
      }

      // 3. Notify parent to refresh profile context
      await onProfileUpdated();

      setSuccessMsg('Account details saved successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      console.error('Failed to update account:', err);
      setErrorMsg(err?.message || 'Failed to save changes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const initials = (displayName || currentUser?.email || 'U')
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close account settings"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-[#273B5C]">
          <div className="w-10 h-10 rounded-xl bg-[#477BFA]/10 text-[#477BFA] flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 id="account-settings-title" className="text-lg font-bold text-slate-900 dark:text-white">
              Account Settings
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
              Manage your personal IELTS ONE credentials and profile
            </p>
          </div>
        </div>

        {/* Feedback messages */}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Profile Card Header */}
        <div className="p-4 mb-5 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/70 flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full ring-2 ring-[#477BFA]/50 overflow-hidden bg-gradient-to-tr from-[#477BFA] via-[#36C6D9] to-[#22C58B] text-white font-bold text-base flex items-center justify-center shrink-0 shadow-md">
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  className="w-full h-full object-cover"
                  onError={() => setPhotoURL('')}
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
          </div>
          <div className="overflow-hidden min-w-0 flex-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {displayName || 'IELTS Candidate'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-[#A4B1C4] truncate">
              {currentUser?.email}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#477BFA]/10 text-[#477BFA] dark:text-[#36C6D9] uppercase">
                {userProfile?.examType === 'general' ? 'General Training' : 'Academic'}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-[#A4B1C4]">
                Target Band: <span className="font-semibold text-slate-900 dark:text-white">{userProfile?.targetBand ?? 7.5}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Editable Form */}
        <form onSubmit={handleSave} className="space-y-4">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Display Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your full name"
                required
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
              />
            </div>
          </div>

          {/* Registered Email (Read-only as enforced by auth) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Registered Email
              </label>
              <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Verified via Firebase
              </span>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                value={currentUser?.email || ''}
                disabled
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-slate-100 dark:bg-[#101827]/50 text-slate-500 dark:text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Profile Picture URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Profile Photo URL <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none focus:border-[#477BFA]"
            />
          </div>

          {/* Authentication Provider & Details Info Box */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#101827] border border-slate-200 dark:border-[#273B5C]/70 space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#A4B1C4] flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#477BFA]" />
              Authentication & Security Details
            </h4>

            {/* Provider row */}
            <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/60 dark:border-[#273B5C]/50">
              <span className="text-slate-500 dark:text-[#A4B1C4]">Sign-In Provider</span>
              <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                {isGoogle ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                    <span>Google Account</span>
                  </>
                ) : isPassword ? (
                  <>
                    <Key className="w-3.5 h-3.5 text-[#477BFA]" />
                    <span>Email & Password</span>
                  </>
                ) : (
                  <span>Firebase Authentication</span>
                )}
              </div>
            </div>

            {/* Account Creation Date */}
            <div className="flex items-center justify-between text-xs border-t border-slate-200/60 dark:border-[#273B5C]/50 pt-1.5">
              <span className="text-slate-500 dark:text-[#A4B1C4]">Account Created</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {formattedCreationDate}
              </span>
            </div>

            {/* Last Active */}
            <div className="flex items-center justify-between text-xs border-t border-slate-200/60 dark:border-[#273B5C]/50 pt-1.5">
              <span className="text-slate-500 dark:text-[#A4B1C4]">Last Session</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {formattedLastSignIn}
              </span>
            </div>

            {/* Account Status */}
            <div className="flex items-center justify-between text-xs border-t border-slate-200/60 dark:border-[#273B5C]/50 pt-1.5">
              <span className="text-slate-500 dark:text-[#A4B1C4]">Account Status</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Active & Protected</span>
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-[#273B5C]">
            {onOpenGoals ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGoals();
                }}
                className="text-xs text-[#477BFA] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
                <span>Adjust IELTS Goals</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2B45] cursor-pointer disabled:opacity-50"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white shadow-xs cursor-pointer disabled:opacity-50 transition-colors"
              >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
