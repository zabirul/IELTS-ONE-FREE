import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  deleteUser,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { ExamType, UserProfile } from '../types';

export const AuthService = {
  async register(
    name: string,
    email: string,
    pass: string,
    examType: ExamType = 'academic'
  ): Promise<FirebaseUser> {
    let userCredential;

    // STAGE 1: Firebase Authentication
    try {
      userCredential = await createUserWithEmailAndPassword(auth, email.trim(), pass);
    } catch (authError: any) {
      // Diagnostic log (SAFE: Never log the password or tokens)
      console.error('[IELTS ONE Auth Registration Failure - Auth Stage]', {
        stage: 'auth',
        code: authError?.code,
        message: authError?.message,
        email: email.trim(),
        timestamp: new Date().toISOString(),
      });
      authError.stage = 'auth';
      throw authError;
    }

    const user = userCredential.user;

    // Update Auth displayName (non-blocking)
    if (name.trim()) {
      try {
        await updateProfile(user, { displayName: name.trim() });
      } catch (profileErr) {
        console.warn('Update Auth displayName deferred:', profileErr);
      }
    }

    // Try sending verification email non-blockingly
    try {
      await sendEmailVerification(user);
    } catch (e) {
      console.warn('Verification email dispatch deferred:', e);
    }

    const now = new Date().toISOString();

    // STAGE 2: Firestore User Profile Initialization
    try {
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        displayName: name.trim() || email.split('@')[0],
        email: user.email || email.trim(),
        photoURL: user.photoURL || '',
        createdAt: now,
        updatedAt: now,
        emailVerified: user.emailVerified,
        accountStatus: 'active',
        onboardingCompleted: false, // Redirects to onboarding
        role: 'student',
      }, { merge: true });

      // Initialize default preferences in subcollection
      await setDoc(doc(db, 'users', user.uid, 'preferences', 'profile'), {
        examType,
        targetOverallBand: 7.5,
        targetListeningBand: 8.0,
        targetReadingBand: 8.0,
        targetWritingBand: 7.0,
        targetSpeakingBand: 7.5,
        currentEnglishLevel: 'Intermediate (B2)',
        targetExamDate: '',
        dailyStudyMinutes: 60,
        preferredLanguage: 'en',
        theme: 'dark',
        notificationsEnabled: true,
        updatedAt: now,
      }, { merge: true });

      // Initialize clean progress structure
      await setDoc(doc(db, 'users', user.uid, 'progress', 'overview'), {
        listeningEstimatedBand: null,
        readingEstimatedBand: null,
        writingEstimatedBand: null,
        speakingEstimatedBand: null,
        overallEstimatedBand: null,
        totalPracticeSessions: 0,
        completedMockExams: 0,
        totalStudyMinutes: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastActivityAt: now,
        updatedAt: now,
      }, { merge: true });
    } catch (firestoreError: any) {
      console.error('[IELTS ONE Auth Registration Failure - Profile Creation Stage]', {
        stage: 'profile_creation',
        uid: user.uid,
        email: user.email,
        code: firestoreError?.code || 'firestore_error',
        message: firestoreError?.message,
        timestamp: new Date().toISOString(),
      });
      firestoreError.stage = 'profile_creation';
      firestoreError.uid = user.uid;
      throw firestoreError;
    }

    return user;
  },

  async login(email: string, pass: string): Promise<FirebaseUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), pass);
      return userCredential.user;
    } catch (authError: any) {
      console.error('[IELTS ONE Auth Login Failure]', {
        stage: 'auth',
        code: authError?.code,
        message: authError?.message,
        email: email.trim(),
        timestamp: new Date().toISOString(),
      });
      authError.stage = 'auth';
      throw authError;
    }
  },

  async loginWithGoogle(): Promise<FirebaseUser> {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Check if user document already exists; if not, initialize profile
    const userDocRef = doc(db, 'users', user.uid);
    let docSnap;
    try {
      docSnap = await getDoc(userDocRef);
    } catch (error) {
      console.warn('Initial getDoc check warning in Google login:', error);
    }

    if (!docSnap || !docSnap.exists()) {
      const now = new Date().toISOString();
      try {
        await setDoc(userDocRef, {
          uid: user.uid,
          displayName: user.displayName || user.email?.split('@')[0] || 'IELTS Candidate',
          email: user.email || '',
          photoURL: user.photoURL || '',
          createdAt: now,
          updatedAt: now,
          emailVerified: user.emailVerified,
          accountStatus: 'active',
          onboardingCompleted: false,
          role: 'student',
        }, { merge: true });

        await setDoc(doc(db, 'users', user.uid, 'preferences', 'profile'), {
          examType: 'academic',
          targetOverallBand: 7.5,
          targetListeningBand: 8.0,
          targetReadingBand: 8.0,
          targetWritingBand: 7.0,
          targetSpeakingBand: 7.5,
          currentEnglishLevel: 'Intermediate (B2)',
          targetExamDate: '',
          dailyStudyMinutes: 60,
          preferredLanguage: 'en',
          theme: 'dark',
          notificationsEnabled: true,
          updatedAt: now,
        }, { merge: true });

        await setDoc(doc(db, 'users', user.uid, 'progress', 'overview'), {
          listeningEstimatedBand: null,
          readingEstimatedBand: null,
          writingEstimatedBand: null,
          speakingEstimatedBand: null,
          overallEstimatedBand: null,
          totalPracticeSessions: 0,
          completedMockExams: 0,
          totalStudyMinutes: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActivityAt: now,
          updatedAt: now,
        }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      }
    }

    return user;
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  },

  async deleteAccount(): Promise<void> {
    const user = auth.currentUser;
    if (!user) throw new Error('No authenticated user found');
    await deleteUser(user);
  },
};
