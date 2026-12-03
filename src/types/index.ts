export type ExamType = 'academic' | 'general';
export type SkillType = 'listening' | 'reading' | 'writing' | 'speaking';
export type ThemeMode = 'dark' | 'light' | 'system';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  examType: ExamType;
  targetBand: number;
  targetSkills: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  currentLevel: string; // e.g. 'Intermediate (B2)', 'Upper-Intermediate (C1)'
  examDate?: string;
  dailyStudyMinutes: number;
  avatar?: string;
  onboarded: boolean;
  createdAt: string;
}

export interface SkillCardData {
  skill: SkillType;
  title: string;
  latestBand: number | null;
  previousBand: number | null;
  trend: 'up' | 'down' | 'same' | 'none';
  completedExercises: number;
  recommendedActivity: string;
}

export interface ReadingQuestion {
  id: string;
  questionNumber: number;
  type: 'multiple-choice' | 'true-false-not-given' | 'yes-no-not-given' | 'matching-headings' | 'sentence-completion' | 'summary-completion';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  passageEvidence: string;
}

export interface ReadingPassage {
  id: string;
  sectionNumber: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  content: string; // paragraphs with marked labels or raw text
  questions: ReadingQuestion[];
}

export interface ReadingTest {
  id: string;
  title: string;
  examType: ExamType;
  timeLimitMinutes: number;
  passages: ReadingPassage[];
}

export interface ListeningQuestion {
  id: string;
  questionNumber: number;
  type: 'multiple-choice' | 'form-completion' | 'note-completion' | 'matching' | 'map-labelling';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  transcriptEvidence: string;
}

export interface ListeningSection {
  id: string;
  sectionNumber: 1 | 2 | 3 | 4;
  title: string;
  contextDescription: string;
  audioScript: string;
  accent: 'British' | 'Australian' | 'American' | 'International';
  questions: ListeningQuestion[];
}

export interface ListeningTest {
  id: string;
  title: string;
  timeLimitMinutes: number;
  sections: ListeningSection[];
}

export interface WritingTaskData {
  id: string;
  taskType: 'task-1' | 'task-2';
  examType: ExamType;
  title: string;
  prompt: string;
  timeLimitMinutes: number;
  minWords: number;
  chartType?: 'bar' | 'line' | 'pie' | 'table' | 'process' | 'letter';
  chartDetails?: {
    labels: string[];
    datasets: { label: string; data: number[]; color?: string }[];
    notes?: string;
  };
  letterGuidelines?: string[];
}

export interface WritingEvaluation {
  id: string;
  submissionId: string;
  taskType: 'task-1' | 'task-2';
  examType: ExamType;
  prompt: string;
  essayText: string;
  wordCount: number;
  createdAt: string;
  estimated_band: number;
  isAiConfigured: boolean;
  message?: string;
  criteria: {
    task_achievement: { band: number; feedback: string };
    coherence_cohesion: { band: number; feedback: string };
    lexical_resource: { band: number; feedback: string };
    grammatical_range_accuracy: { band: number; feedback: string };
  };
  strengths: string[];
  weaknesses: string[];
  sentence_improvements: { original: string; improved: string; reason: string }[];
  sample_high_band_paragraph: string;
  recommendations: string[];
}

export interface SpeakingPartData {
  partNumber: 1 | 2 | 3;
  title: string;
  topic: string;
  instructions: string;
  questions?: string[];
  cueCard?: {
    topic: string;
    bulletPoints: string[];
    prepTimeSeconds: number;
    speakingTimeSeconds: number;
  };
}

export interface SpeakingEvaluation {
  id: string;
  part: number;
  topic: string;
  createdAt: string;
  estimated_band: number;
  isAiConfigured: boolean;
  criteria: {
    fluency_coherence: { band: number; feedback: string };
    lexical_resource: { band: number; feedback: string };
    grammatical_range_accuracy: { band: number; feedback: string };
    pronunciation: { band: number; feedback: string };
  };
  strengths: string[];
  weaknesses: string[];
  recommended_improvements: string[];
  sample_high_scoring_response: string;
  transcript: string;
  audioDurationSeconds: number;
}

export interface MockExamSession {
  id: string;
  title: string;
  examType: ExamType;
  date: string;
  status: 'in-progress' | 'completed';
  activeModule: SkillType;
  scores: {
    listening?: { rawScore: number; maxScore: number; band: number };
    reading?: { rawScore: number; maxScore: number; band: number };
    writing?: { task1Band?: number; task2Band?: number; band: number };
    speaking?: { band: number };
    overallBand?: number;
  };
}

export interface StudyTask {
  id: string;
  title: string;
  skill: SkillType;
  day: string;
  durationMinutes: number;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface VocabularyWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  topic: string;
  collocations: string[];
  exampleSentence: string;
  bandLevel: '6.5+' | '7.5+' | '8.5+';
  mastery: 'new' | 'learning' | 'mastered';
  notes?: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  category: string;
  bandImpact: string;
  explanation: string;
  formula: string;
  correctExamples: string[];
  commonMistakes: { mistake: string; correction: string; reason: string }[];
  quizQuestions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface WeaknessItem {
  id: string;
  skill: SkillType;
  question_type: string;
  priority: 'High' | 'Medium' | 'Low';
  evidence: string;
  target_improvement: string;
  recommendedAction: string;
}
