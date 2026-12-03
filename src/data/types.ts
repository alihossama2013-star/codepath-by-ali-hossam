export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export type SimulatorLanguage =
  | 'html'
  | 'css'
  | 'javascript'
  | 'tsx'
  | 'typescript'
  | 'sql';

export interface TagSpec {
  tag: string;
  syntax: string;
  attributes: LocalizedText;
  description: LocalizedText;
}

export interface LessonExplanation {
  overview: LocalizedText;
  howItWorks: LocalizedText;
  keyPoints: LocalizedList;
  commonMistake: LocalizedText;
}

export interface LessonSection {
  heading: LocalizedText;
  body: LocalizedText;
  code?: string;
  codeLanguage?: string;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface PlaygroundStarter {
  html: string;
  css: string;
  js: string;
}

export interface CodeQuizCheck {
  label: string;
  ok: boolean;
}

export interface CodeQuizQuestion {
  id: string;
  prompt: LocalizedText;
  language: SimulatorLanguage;
  validate: (code: PlaygroundStarter, lang: 'en' | 'ar') => {
    passed: boolean;
    checks: CodeQuizCheck[];
  };
}

export interface LessonExercise {
  id: string;
  kind: 'isolated' | 'integrated';
  title: LocalizedText;
  prompt: LocalizedText;
  language: SimulatorLanguage;
  defaultTab: 'html' | 'css' | 'js';
  starter: PlaygroundStarter;
  validate: (code: PlaygroundStarter, lang: 'en' | 'ar') => {
    passed: boolean;
    checks: CodeQuizCheck[];
  };
}

export interface Lesson {
  id: string;
  languageId: string;
  chapterId: string;
  order: number;
  durationMinutes: number;
  tags?: string[];
  tagSpecs?: TagSpec[];
  title: LocalizedText;
  summary: LocalizedText;
  explanation?: LessonExplanation;
  imageUrl?: string;
  imageAlt?: LocalizedText;
  imageCaption?: LocalizedText;
  sections: LessonSection[];
  challenge: LocalizedText;
  starterCode: PlaygroundStarter;
  exercises?: LessonExercise[];
  quiz: QuizQuestion[];
  codeQuiz?: CodeQuizQuestion[];
  isReview?: boolean;
  reviewedLessonIds?: [string, string];
  reviewedLessonTitles?: [LocalizedText, LocalizedText];
}

export interface Chapter {
  id: string;
  languageId: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LanguageCourse {
  id: string;
  number: string;
  name: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GraduationProjectRequirement {
  id: string;
  chapterId: string;
  chapterNumber: string;
  chapterTitle: LocalizedText;
  requirement: LocalizedText;
  hint: LocalizedText;
  check: (code: PlaygroundStarter) => boolean;
}

export interface GraduationProject {
  id: string;
  languageId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  brief: LocalizedText;
  estimatedMinutes: number;
  simLanguage: SimulatorLanguage;
  defaultTab: 'html' | 'css' | 'js';
  starter: PlaygroundStarter;
  requirements: GraduationProjectRequirement[];
}

export interface TrackVideoVersion {
  videoId: string;
  watchUrl: string;
  title: LocalizedText;
  creator: string;
  fallbackDurationSeconds: number;
  summary: LocalizedText;
}

export interface TrackVsCodeExtension {
  id: string;
  name: string;
  purpose: LocalizedText;
}

export interface TrackVsCodeShortcut {
  keys: string;
  action: LocalizedText;
}

export interface TrackVideoSpec {
  id: string;
  languageId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  enVideo: TrackVideoVersion;
  arVideo: TrackVideoVersion;
  trackCoveragePoints: LocalizedList;
  vsCodeWorkflowSteps: LocalizedList;
  vsCodeExtensions: TrackVsCodeExtension[];
  vsCodeShortcuts: TrackVsCodeShortcut[];
}

export interface TrackExamQuestion {
  id: string;
  languageId: string;
  topicTag: LocalizedText;
  difficulty: 'applied' | 'debug' | 'synthesis';
  codeSnippet?: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

