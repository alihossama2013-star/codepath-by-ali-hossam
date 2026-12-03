import { EarnedAchievementRecord } from '../data/milestones';
import { EarnedTokenRecord } from '../data/tokens';
import { GoalPathId } from '../data/learningPaths';
import { FlashcardReviewState } from '../data/flashcards';

export type ResumableView =
  | 'landing'
  | 'roadmap'
  | 'lesson'
  | 'track-mastery'
  | 'graduation'
  | 'playground'
  | 'lab'
  | 'stack3d'
  | 'dashboard';
export type LessonTab = 'learn' | 'practice' | 'assessment';
export type MasteryTab = 'video' | 'exam';
export type LabTab = 'bughunt' | 'projects' | 'visualizers' | 'flashcards';

export interface WorkspaceProgressPayload {
  completedLessons: string[];
  completedTrackVideos?: string[];
  passedTrackExams?: string[];
  trackExamScores?: Record<string, number>;
  completedProjects?: string[];
  readLessons: string[];
  passedExercises: string[];
  passedSubExercises?: string[];
  quizScores: Record<string, number>;
  completionDates: string[];
  activeLessonId?: string;
  activeProjectId?: string;
  activeMasteryLanguageId?: string;
  activeMasteryTab?: MasteryTab;
  selectedLanguageId?: string | null;
  lastView?: ResumableView;
  activeLessonTab?: LessonTab;
  selectedGoalPath?: GoalPathId;
  completedBugHunts?: string[];
  completedMiniProjects?: string[];
  completedSandboxTasks?: string[];
  flashcardReviews?: Record<string, FlashcardReviewState>;
  activeLabTab?: LabTab;
  activeLabChallengeId?: string;
}

export interface WorkspaceSnapshot {
  progress: WorkspaceProgressPayload;
  tokens: Record<string, EarnedTokenRecord>;
  achievements: Record<string, EarnedAchievementRecord>;
}

const WORKSPACE_STORAGE_KEY = 'codepath_workspace_v1';

export function loadWorkspaceSnapshot(): WorkspaceSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WorkspaceSnapshot;
    if (!parsed || typeof parsed !== 'object' || !parsed.progress) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveWorkspaceSnapshot(snapshot: WorkspaceSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearWorkspaceSnapshot(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(WORKSPACE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
