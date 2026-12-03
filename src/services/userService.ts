import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  UserProfile,
  ExamType,
  WritingEvaluation,
  SpeakingEvaluation,
  StudyTask,
  VocabularyWord,
  MockExamSession,
} from '../types';

export const UserService = {
  async getFullUserProfile(uid: string): Promise<UserProfile | null> {
    const userPath = `users/${uid}`;
    try {
      let userSnap = await getDoc(doc(db, 'users', uid));

      // Self-healing: if authenticated user's document doesn't exist yet, initialize it cleanly
      if (!userSnap.exists()) {
        const currentUser = auth.currentUser;
        if (currentUser && currentUser.uid === uid) {
          const now = new Date().toISOString();
          const initialData = {
            uid,
            displayName: currentUser.displayName || currentUser.email?.split('@')[0] || 'IELTS Candidate',
            email: currentUser.email || '',
            photoURL: currentUser.photoURL || '',
            createdAt: now,
            updatedAt: now,
            emailVerified: currentUser.emailVerified,
            accountStatus: 'active',
            onboardingCompleted: false,
            role: 'student',
          };

          try {
            await setDoc(doc(db, 'users', uid), initialData, { merge: true });
            await setDoc(
              doc(db, 'users', uid, 'preferences', 'profile'),
              {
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
              },
              { merge: true }
            );

            await setDoc(
              doc(db, 'users', uid, 'progress', 'overview'),
              {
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
              },
              { merge: true }
            );
          } catch (initErr) {
            console.warn('Auto-healing user profile deferred:', initErr);
          }

          return {
            id: uid,
            name: initialData.displayName,
            email: initialData.email,
            examType: 'academic',
            targetBand: 7.5,
            targetSkills: {
              listening: 8.0,
              reading: 8.0,
              writing: 7.0,
              speaking: 7.5,
            },
            currentLevel: 'Intermediate (B2)',
            examDate: '',
            dailyStudyMinutes: 60,
            avatar: initialData.photoURL,
            onboarded: false,
            createdAt: now,
          };
        }
        return null;
      }

      const userData = userSnap.data();

      // Fetch preferences
      let prefData: any = {};
      try {
        const prefSnap = await getDoc(doc(db, 'users', uid, 'preferences', 'profile'));
        if (prefSnap.exists()) {
          prefData = prefSnap.data();
        }
      } catch (e) {
        console.warn('Preferences load deferred:', e);
      }

      return {
        id: uid,
        name: userData.displayName || 'IELTS Candidate',
        email: userData.email || '',
        examType: (prefData.examType as ExamType) || 'academic',
        targetBand: prefData.targetOverallBand || 7.5,
        targetSkills: {
          listening: prefData.targetListeningBand || 8.0,
          reading: prefData.targetReadingBand || 8.0,
          writing: prefData.targetWritingBand || 7.0,
          speaking: prefData.targetSpeakingBand || 7.5,
        },
        currentLevel: prefData.currentEnglishLevel || 'Intermediate (B2)',
        examDate: prefData.targetExamDate || '',
        dailyStudyMinutes: prefData.dailyStudyMinutes || 60,
        avatar: userData.photoURL || '',
        onboarded: userData.onboardingCompleted ?? false,
        createdAt: userData.createdAt || new Date().toISOString(),
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, userPath);
    }
  },

  async updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
    const userPath = `users/${uid}`;
    const prefPath = `users/${uid}/preferences/profile`;
    const now = new Date().toISOString();

    try {
      if (updates.name !== undefined || updates.onboarded !== undefined || updates.avatar !== undefined) {
        await setDoc(
          doc(db, 'users', uid),
          {
            uid,
            ...(updates.name !== undefined ? { displayName: updates.name } : {}),
            ...(updates.avatar !== undefined ? { photoURL: updates.avatar } : {}),
            ...(updates.onboarded !== undefined ? { onboardingCompleted: updates.onboarded } : {}),
            updatedAt: now,
          },
          { merge: true }
        );
      }

      await setDoc(
        doc(db, 'users', uid, 'preferences', 'profile'),
        {
          ...(updates.examType !== undefined ? { examType: updates.examType } : {}),
          ...(updates.targetBand !== undefined ? { targetOverallBand: updates.targetBand } : {}),
          ...(updates.targetSkills?.listening !== undefined ? { targetListeningBand: updates.targetSkills.listening } : {}),
          ...(updates.targetSkills?.reading !== undefined ? { targetReadingBand: updates.targetSkills.reading } : {}),
          ...(updates.targetSkills?.writing !== undefined ? { targetWritingBand: updates.targetSkills.writing } : {}),
          ...(updates.targetSkills?.speaking !== undefined ? { targetSpeakingBand: updates.targetSkills.speaking } : {}),
          ...(updates.currentLevel !== undefined ? { currentEnglishLevel: updates.currentLevel } : {}),
          ...(updates.examDate !== undefined ? { targetExamDate: updates.examDate } : {}),
          ...(updates.dailyStudyMinutes !== undefined ? { dailyStudyMinutes: updates.dailyStudyMinutes } : {}),
          updatedAt: now,
        },
        { merge: true }
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, prefPath);
    }
  },

  // Progress Overview
  async getUserProgress(uid: string) {
    const progPath = `users/${uid}/progress/overview`;
    try {
      const snap = await getDoc(doc(db, 'users', uid, 'progress', 'overview'));
      if (snap.exists()) return snap.data();
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, progPath);
    }
  },

  async updateUserProgress(uid: string, updates: any) {
    const progPath = `users/${uid}/progress/overview`;
    try {
      await setDoc(doc(db, 'users', uid, 'progress', 'overview'), {
        ...updates,
        updatedAt: new Date().toISOString(),
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, progPath);
    }
  },

  // Writing Submissions
  async saveWritingSubmission(uid: string, sub: WritingEvaluation): Promise<void> {
    const path = `users/${uid}/writingSubmissions/${sub.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'writingSubmissions', sub.id), {
        ...sub,
        createdAt: new Date().toISOString(),
      });
      // Update progress estimated band
      await this.updateUserProgress(uid, {
        writingEstimatedBand: sub.estimated_band,
        lastActivityAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getWritingSubmissions(uid: string): Promise<WritingEvaluation[]> {
    const path = `users/${uid}/writingSubmissions`;
    try {
      const q = query(collection(db, 'users', uid, 'writingSubmissions'), orderBy('createdAt', 'desc'), limit(20));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as WritingEvaluation);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  // Speaking Sessions
  async saveSpeakingSession(uid: string, sub: SpeakingEvaluation): Promise<void> {
    const path = `users/${uid}/speakingSessions/${sub.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'speakingSessions', sub.id), {
        ...sub,
        createdAt: new Date().toISOString(),
      });
      await this.updateUserProgress(uid, {
        speakingEstimatedBand: sub.estimated_band,
        lastActivityAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getSpeakingSessions(uid: string): Promise<SpeakingEvaluation[]> {
    const path = `users/${uid}/speakingSessions`;
    try {
      const q = query(collection(db, 'users', uid, 'speakingSessions'), orderBy('createdAt', 'desc'), limit(20));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as SpeakingEvaluation);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  // Reading Attempts
  async saveReadingAttempt(uid: string, attempt: any): Promise<void> {
    const path = `users/${uid}/readingAttempts/${attempt.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'readingAttempts', attempt.id), {
        ...attempt,
        createdAt: new Date().toISOString(),
      });
      await this.updateUserProgress(uid, {
        readingEstimatedBand: attempt.band,
        lastActivityAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getReadingAttempts(uid: string): Promise<any[]> {
    const path = `users/${uid}/readingAttempts`;
    try {
      const q = query(collection(db, 'users', uid, 'readingAttempts'), orderBy('createdAt', 'desc'), limit(20));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  // Listening Attempts
  async saveListeningAttempt(uid: string, attempt: any): Promise<void> {
    const path = `users/${uid}/listeningAttempts/${attempt.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'listeningAttempts', attempt.id), {
        ...attempt,
        createdAt: new Date().toISOString(),
      });
      await this.updateUserProgress(uid, {
        listeningEstimatedBand: attempt.band,
        lastActivityAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getListeningAttempts(uid: string): Promise<any[]> {
    const path = `users/${uid}/listeningAttempts`;
    try {
      const q = query(collection(db, 'users', uid, 'listeningAttempts'), orderBy('createdAt', 'desc'), limit(20));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  // Mock Exams
  async saveMockExam(uid: string, exam: MockExamSession): Promise<void> {
    const path = `users/${uid}/mockExams/${exam.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'mockExams', exam.id), {
        ...exam,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getMockExams(uid: string): Promise<MockExamSession[]> {
    const path = `users/${uid}/mockExams`;
    try {
      const snap = await getDocs(collection(db, 'users', uid, 'mockExams'));
      return snap.docs.map((d) => d.data() as MockExamSession);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  // Study Tasks
  async getStudyTasks(uid: string): Promise<StudyTask[]> {
    const path = `users/${uid}/studyTasks`;
    try {
      const snap = await getDocs(collection(db, 'users', uid, 'studyTasks'));
      return snap.docs.map((d) => d.data() as StudyTask);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async saveStudyTask(uid: string, task: StudyTask): Promise<void> {
    const path = `users/${uid}/studyTasks/${task.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'studyTasks', task.id), task);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async toggleStudyTask(uid: string, taskId: string, completed: boolean): Promise<void> {
    const path = `users/${uid}/studyTasks/${taskId}`;
    try {
      await updateDoc(doc(db, 'users', uid, 'studyTasks', taskId), {
        completed,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  // Vocabulary
  async getSavedWords(uid: string): Promise<VocabularyWord[]> {
    const path = `users/${uid}/vocabulary`;
    try {
      const snap = await getDocs(collection(db, 'users', uid, 'vocabulary'));
      return snap.docs.map((d) => d.data() as VocabularyWord);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async saveWord(uid: string, word: VocabularyWord): Promise<void> {
    const path = `users/${uid}/vocabulary/${word.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'vocabulary', word.id), word);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },
};
