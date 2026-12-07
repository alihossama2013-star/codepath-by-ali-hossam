import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getRedirectResult, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { AppView, Language, Theme, translations, Translations } from '../i18n/translations';
import { languages, lessons, PlaygroundStarter, playgroundTemplates } from '../data/curriculum';
import {
  getGraduationProjectById,
  getGraduationProjectForLanguage,
  graduationProjects,
} from '../data/graduationProjects';
import {
  computeQualifiedAchievements,
  EarnedAchievementRecord,
} from '../data/milestones';
import { EarnedTokenRecord, getTokenForLesson } from '../data/tokens';
import {
  clearWorkspaceSnapshot,
  LabTab,
  LessonTab,
  loadWorkspaceSnapshot,
  MasteryTab,
  ResumableView,
  saveWorkspaceSnapshot,
  WorkspaceProgressPayload,
  WorkspaceSnapshot,
} from '../utils/progressSync';
import { TRACK_EXAM_PASS_PERCENT } from '../data/trackExams';
import { GoalPathId } from '../data/learningPaths';
import {
  FlashcardRating,
  FlashcardReviewState,
  scheduleFlashcardReview,
} from '../data/flashcards';
import {
  calculateStreakStats,
  getLocalDateKey,
  sanitizeDateList,
  StreakStats,
} from '../utils/streak';
import { auth, isVerifiedOwnerAdmin } from '../lib/firebase';
import {
  applyRemoteDraftsToLocal,
  applyRemoteVideoProgressToLocal,
  fetchUserDrafts,
  fetchUserWorkspace,
  mergeSnapshots,
  saveUserWorkspace,
  syncLocalDraftsToFirestore,
} from '../services/firestoreWorkspace';

export type CloudSyncState = 'guest' | 'syncing' | 'synced' | 'unverified' | 'error';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: Translations;
  view: AppView;
  setView: (view: AppView) => void;
  selectedLanguageId: string | null;
  setSelectedLanguageId: (languageId: string | null) => void;
  openLanguage: (languageId: string) => void;
  isLanguageUnlocked: (languageId: string) => boolean;
  activeLessonId: string;
  activeLessonTab: LessonTab;
  setActiveLessonTab: (tab: LessonTab) => void;
  openLesson: (lessonId: string) => void;
  isLessonUnlocked: (lessonId: string) => boolean;
  completedLessons: string[];
  toggleLessonComplete: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  completedProjects: string[];
  activeProjectId: string;
  openGraduationProject: (languageId: string) => void;
  markProjectComplete: (projectId: string) => void;
  isProjectUnlocked: (languageId: string) => boolean;
  isProjectCompleted: (languageId: string) => boolean;
  completedTrackVideos: string[];
  passedTrackExams: string[];
  trackExamScores: Record<string, number>;
  activeMasteryLanguageId: string;
  activeMasteryTab: MasteryTab;
  setActiveMasteryTab: (tab: MasteryTab) => void;
  openTrackMastery: (languageId: string, tab?: MasteryTab) => void;
  isTrackVideoUnlocked: (languageId: string) => boolean;
  isTrackVideoWatched: (languageId: string) => boolean;
  markTrackVideoWatched: (languageId: string) => void;
  isTrackExamUnlocked: (languageId: string) => boolean;
  isTrackExamPassed: (languageId: string) => boolean;
  recordTrackExamScore: (languageId: string, scorePercent: number) => void;
  readLessons: string[];
  markLessonRead: (lessonId: string) => void;
  isLessonRead: (lessonId: string) => boolean;
  passedExercises: string[];
  markExercisePassed: (lessonId: string) => void;
  isExercisePassed: (lessonId: string) => boolean;
  passedSubExercises: string[];
  markSubExercisePassed: (lessonId: string, stepIndex: 1 | 2) => void;
  isSubExercisePassed: (lessonId: string, stepIndex: 1 | 2) => boolean;
  quizScores: Record<string, number>;
  recordQuizScore: (lessonId: string, scorePercent: number) => void;
  completionDates: string[];
  streakStats: StreakStats;
  earnedTokens: Record<string, EarnedTokenRecord>;
  earnedAchievements: Record<string, EarnedAchievementRecord>;
  playgroundCode: PlaygroundStarter;
  setPlaygroundCode: React.Dispatch<React.SetStateAction<PlaygroundStarter>>;
  savePlaygroundCode: (code?: PlaygroundStarter) => void;
  loadStarterInPlayground: (starter: PlaygroundStarter) => void;
  selectedGoalPath: GoalPathId;
  setSelectedGoalPath: (pathId: GoalPathId) => void;
  completedBugHunts: string[];
  markBugHuntCompleted: (challengeId: string) => void;
  completedMiniProjects: string[];
  markMiniProjectCompleted: (projectId: string) => void;
  completedSandboxTasks: string[];
  markSandboxTaskCompleted: (taskId: string) => void;
  flashcardReviews: Record<string, FlashcardReviewState>;
  reviewFlashcard: (cardId: string, rating: FlashcardRating) => void;
  resetFlashcards: () => void;
  activeLabTab: LabTab;
  setActiveLabTab: (tab: LabTab) => void;
  activeLabChallengeId: string | undefined;
  setActiveLabChallengeId: (id: string | undefined) => void;
  openLabTab: (tab: LabTab, challengeId?: string) => void;
  resetProgress: () => void;
  user: User | null;
  authReady: boolean;
  cloudInitialLoaded: boolean;
  isOwnerAdmin: boolean;
  cloudSyncState: CloudSyncState;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  ownerVaultOpen: boolean;
  setOwnerVaultOpen: (open: boolean) => void;
  signOutUser: () => Promise<void>;
  syncNow: () => Promise<void>;
  refreshAuthUser: () => Promise<void>;
  notifyCloudDirty: () => void;
}

const STORAGE_KEYS = {
  lang: 'codepath_lang',
  theme: 'codepath_theme',
  playground: 'codepath_playground_code',
  ownerUid: 'codepath_owner_uid',
};

function loadPlaygroundCode(): PlaygroundStarter {
  if (typeof window === 'undefined') return playgroundTemplates.card;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.playground);
    return raw ? (JSON.parse(raw) as PlaygroundStarter) : playgroundTemplates.card;
  } catch {
    return playgroundTemplates.card;
  }
}

function isLessonUnlockedWith(lessonId: string, doneList: string[]): boolean {
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  return doneList.includes(lessons[idx - 1].id);
}

// Strict prerequisite gating enabled for public release (set true only for internal video preview)
const UNLOCK_VIDEOS_PREVIEW_ONLY = false;

function areTrackLessonsDoneWith(languageId: string, doneList: string[]): boolean {
  const langLessons = lessons.filter((l) => l.languageId === languageId);
  return langLessons.length > 0 && langLessons.every((l) => doneList.includes(l.id));
}

function isProjectUnlockedWith(
  languageId: string,
  doneList: string[],
  doneVideos: string[] = []
): boolean {
  return areTrackLessonsDoneWith(languageId, doneList) && doneVideos.includes(languageId);
}

function isLanguageUnlockedWith(
  languageId: string,
  doneList: string[],
  doneProjects: string[] = [],
  doneVideos: string[] = [],
  passedExams: string[] = []
): boolean {
  const idx = languages.findIndex((item) => item.id === languageId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  const prevLang = languages[idx - 1];
  const lessonsDone = areTrackLessonsDoneWith(prevLang.id, doneList);
  const videoDone = doneVideos.includes(prevLang.id);
  const prevProject = getGraduationProjectForLanguage(prevLang.id);
  const projectDone = prevProject ? doneProjects.includes(prevProject.id) : true;
  const examDone = passedExams.includes(prevLang.id);
  return lessonsDone && videoDone && projectDone && examDone;
}

function createEmptyProgress(): WorkspaceProgressPayload {
  return {
    completedLessons: [],
    completedTrackVideos: [],
    passedTrackExams: [],
    trackExamScores: {},
    completedProjects: [],
    readLessons: [],
    passedExercises: [],
    passedSubExercises: [],
    quizScores: {},
    completionDates: [],
    activeLessonId: lessons[0].id,
    activeProjectId: graduationProjects[0]?.id ?? 'grad-html',
    activeMasteryLanguageId: languages[0].id,
    activeMasteryTab: 'video',
    selectedLanguageId: null,
    lastView: 'landing',
    activeLessonTab: 'learn',
    selectedGoalPath: 'all',
    completedBugHunts: [],
    completedMiniProjects: [],
    completedSandboxTasks: [],
    flashcardReviews: {},
    activeLabTab: 'bughunt',
    activeLabChallengeId: undefined,
  };
}

function buildInitialWorkspace() {
  const saved = loadWorkspaceSnapshot();
  if (!saved) {
    return {
      progress: createEmptyProgress(),
      tokens: {} as Record<string, EarnedTokenRecord>,
      achievements: {} as Record<string, EarnedAchievementRecord>,
    };
  }

  const remote = saved.progress;
  const completedLessons = Array.isArray(remote.completedLessons) ? remote.completedLessons : [];
  const completedTrackVideos = Array.isArray(remote.completedTrackVideos)
    ? remote.completedTrackVideos
    : [];
  const passedTrackExams = Array.isArray(remote.passedTrackExams) ? remote.passedTrackExams : [];
  const trackExamScores =
    remote.trackExamScores && typeof remote.trackExamScores === 'object'
      ? remote.trackExamScores
      : {};
  const completedProjects = Array.isArray(remote.completedProjects) ? remote.completedProjects : [];
  const readLessons = Array.isArray(remote.readLessons) ? remote.readLessons : [];
  const passedExercises = Array.isArray(remote.passedExercises) ? remote.passedExercises : [];
  const passedSubExercises = Array.isArray(remote.passedSubExercises)
    ? remote.passedSubExercises
    : [];
  const quizScores =
    remote.quizScores && typeof remote.quizScores === 'object' ? remote.quizScores : {};
  const completionDates = sanitizeDateList(remote.completionDates);

  const firstIncomplete =
    lessons.find((l) => !completedLessons.includes(l.id))?.id ?? lessons[0].id;
  const restoredLessonId =
    remote.activeLessonId && isLessonUnlockedWith(remote.activeLessonId, completedLessons)
      ? remote.activeLessonId
      : firstIncomplete;
  const restoredLessonObj = lessons.find((l) => l.id === restoredLessonId) ?? lessons[0];

  const candidateProject = remote.activeProjectId
    ? getGraduationProjectById(remote.activeProjectId)
    : undefined;
  const restoredProjectId =
    candidateProject &&
    isProjectUnlockedWith(candidateProject.languageId, completedLessons, completedTrackVideos)
      ? candidateProject.id
      : graduationProjects[0]?.id ?? 'grad-html';

  const candidateMasteryLang =
    remote.activeMasteryLanguageId &&
    languages.some((l) => l.id === remote.activeMasteryLanguageId) &&
    (UNLOCK_VIDEOS_PREVIEW_ONLY ||
      (isLanguageUnlockedWith(
        remote.activeMasteryLanguageId,
        completedLessons,
        completedProjects,
        completedTrackVideos,
        passedTrackExams
      ) &&
        areTrackLessonsDoneWith(remote.activeMasteryLanguageId, completedLessons)))
      ? remote.activeMasteryLanguageId
      : languages[0].id;

  const candidateMasteryTab: MasteryTab =
    remote.activeMasteryTab === 'exam' &&
    isLanguageUnlockedWith(
      candidateMasteryLang,
      completedLessons,
      completedProjects,
      completedTrackVideos,
      passedTrackExams
    ) &&
    areTrackLessonsDoneWith(candidateMasteryLang, completedLessons) &&
    completedTrackVideos.includes(candidateMasteryLang)
      ? 'exam'
      : 'video';

  let restoredLanguageId: string | null = null;
  if (
    remote.selectedLanguageId &&
    isLanguageUnlockedWith(
      remote.selectedLanguageId,
      completedLessons,
      completedProjects,
      completedTrackVideos,
      passedTrackExams
    )
  ) {
    restoredLanguageId = remote.selectedLanguageId;
  } else if (remote.lastView === 'lesson') {
    restoredLanguageId = restoredLessonObj.languageId;
  } else if (remote.lastView === 'graduation' && candidateProject) {
    restoredLanguageId = candidateProject.languageId;
  } else if (remote.lastView === 'track-mastery') {
    restoredLanguageId = candidateMasteryLang;
  }

  const lessonIsDone = completedLessons.includes(restoredLessonId);
  const lessonIsRead = lessonIsDone || readLessons.includes(restoredLessonId);
  const lessonExPassed = lessonIsDone || passedExercises.includes(restoredLessonId);
  let restoredTab: LessonTab = 'learn';
  if (remote.activeLessonTab === 'assessment' && lessonExPassed) {
    restoredTab = 'assessment';
  } else if (remote.activeLessonTab === 'practice' && lessonIsRead) {
    restoredTab = 'practice';
  }

  const nextTokens: Record<string, EarnedTokenRecord> = { ...(saved.tokens ?? {}) };
  for (const lessonId of completedLessons) {
    if (!nextTokens[lessonId]) {
      const spec = getTokenForLesson(lessonId);
      if (spec) {
        nextTokens[lessonId] = {
          uid: 'local',
          lessonId,
          tokenCode: spec.tokenCode,
          languageId: spec.languageId,
          order: spec.index,
          earnedAt: new Date().toISOString(),
        };
      }
    }
  }

  let safeLastView: ResumableView =
    (remote.lastView as string) === 'stack3d' ? 'landing' : (remote.lastView ?? 'landing');
  if (
    safeLastView === 'graduation' &&
    (!candidateProject ||
      !isProjectUnlockedWith(candidateProject.languageId, completedLessons, completedTrackVideos))
  ) {
    safeLastView = 'roadmap';
  } else if (
    safeLastView === 'track-mastery' &&
    (!remote.activeMasteryLanguageId ||
      (!UNLOCK_VIDEOS_PREVIEW_ONLY &&
        !areTrackLessonsDoneWith(remote.activeMasteryLanguageId, completedLessons)))
  ) {
    safeLastView = 'roadmap';
  }

  const selectedGoalPath: GoalPathId = remote.selectedGoalPath ?? 'all';
  const completedBugHunts = Array.isArray(remote.completedBugHunts) ? remote.completedBugHunts : [];
  const completedMiniProjects = Array.isArray(remote.completedMiniProjects)
    ? remote.completedMiniProjects
    : [];
  const completedSandboxTasks = Array.isArray(remote.completedSandboxTasks)
    ? remote.completedSandboxTasks
    : [];
  const flashcardReviews =
    remote.flashcardReviews && typeof remote.flashcardReviews === 'object'
      ? remote.flashcardReviews
      : {};
  const activeLabTab: LabTab = remote.activeLabTab ?? 'bughunt';
  const activeLabChallengeId = remote.activeLabChallengeId;

  return {
    progress: {
      completedLessons,
      completedTrackVideos,
      passedTrackExams,
      trackExamScores,
      completedProjects,
      readLessons,
      passedExercises,
      passedSubExercises,
      quizScores,
      completionDates,
      activeLessonId: restoredLessonId,
      activeProjectId: restoredProjectId,
      activeMasteryLanguageId: candidateMasteryLang,
      activeMasteryTab: candidateMasteryTab,
      selectedLanguageId: restoredLanguageId,
      lastView: safeLastView,
      activeLessonTab: restoredTab,
      selectedGoalPath,
      completedBugHunts,
      completedMiniProjects,
      completedSandboxTasks,
      flashcardReviews,
      activeLabTab,
      activeLabChallengeId,
    },
    tokens: nextTokens,
    achievements: saved.achievements ?? {},
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initialRef = useRef<ReturnType<typeof buildInitialWorkspace> | null>(null);
  if (!initialRef.current) {
    initialRef.current = buildInitialWorkspace();
  }
  const initial = initialRef.current;

  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [view, setViewState] = useState<AppView>(initial.progress.lastView ?? 'landing');
  const [selectedLanguageId, setSelectedLanguageIdState] = useState<string | null>(
    initial.progress.selectedLanguageId ?? null
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    initial.progress.activeLessonId ?? lessons[0].id
  );
  const [activeProjectId, setActiveProjectId] = useState<string>(
    initial.progress.activeProjectId ?? graduationProjects[0]?.id ?? 'grad-html'
  );
  const [activeMasteryLanguageId, setActiveMasteryLanguageId] = useState<string>(
    initial.progress.activeMasteryLanguageId ?? languages[0].id
  );
  const [activeMasteryTab, setActiveMasteryTabState] = useState<MasteryTab>(
    initial.progress.activeMasteryTab ?? 'video'
  );
  const [activeLessonTab, setActiveLessonTabState] = useState<LessonTab>(
    initial.progress.activeLessonTab ?? 'learn'
  );

  const [completedLessons, setCompletedLessons] = useState<string[]>(
    initial.progress.completedLessons
  );
  const [completedTrackVideos, setCompletedTrackVideos] = useState<string[]>(
    initial.progress.completedTrackVideos ?? []
  );
  const [passedTrackExams, setPassedTrackExams] = useState<string[]>(
    initial.progress.passedTrackExams ?? []
  );
  const [trackExamScores, setTrackExamScores] = useState<Record<string, number>>(
    initial.progress.trackExamScores ?? {}
  );
  const [completedProjects, setCompletedProjects] = useState<string[]>(
    initial.progress.completedProjects ?? []
  );
  const [readLessons, setReadLessons] = useState<string[]>(initial.progress.readLessons);
  const [passedExercises, setPassedExercises] = useState<string[]>(
    initial.progress.passedExercises
  );
  const [passedSubExercises, setPassedSubExercises] = useState<string[]>(
    initial.progress.passedSubExercises ?? []
  );
  const [quizScores, setQuizScores] = useState<Record<string, number>>(initial.progress.quizScores);
  const [earnedTokens, setEarnedTokens] = useState<Record<string, EarnedTokenRecord>>(
    initial.tokens
  );
  const [completionDates, setCompletionDates] = useState<string[]>(
    initial.progress.completionDates
  );
  const [earnedAchievements, setEarnedAchievements] = useState<
    Record<string, EarnedAchievementRecord>
  >(initial.achievements);

  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey());
  const [playgroundCode, setPlaygroundCode] = useState<PlaygroundStarter>(loadPlaygroundCode);
  const [selectedGoalPath, setSelectedGoalPathState] = useState<GoalPathId>(
    initial.progress.selectedGoalPath ?? 'all'
  );
  const [completedBugHunts, setCompletedBugHunts] = useState<string[]>(
    initial.progress.completedBugHunts ?? []
  );
  const [completedMiniProjects, setCompletedMiniProjects] = useState<string[]>(
    initial.progress.completedMiniProjects ?? []
  );
  const [completedSandboxTasks, setCompletedSandboxTasks] = useState<string[]>(
    initial.progress.completedSandboxTasks ?? []
  );
  const [flashcardReviews, setFlashcardReviews] = useState<Record<string, FlashcardReviewState>>(
    initial.progress.flashcardReviews ?? {}
  );
  const [activeLabTab, setActiveLabTabState] = useState<LabTab>(
    initial.progress.activeLabTab ?? 'bughunt'
  );
  const [activeLabChallengeId, setActiveLabChallengeIdState] = useState<string | undefined>(
    initial.progress.activeLabChallengeId
  );

  const progressRef = useRef<WorkspaceProgressPayload>(initial.progress);
  progressRef.current = {
    completedLessons,
    completedTrackVideos,
    passedTrackExams,
    trackExamScores,
    completedProjects,
    readLessons,
    passedExercises,
    passedSubExercises,
    quizScores,
    completionDates,
    activeLessonId,
    activeProjectId,
    activeMasteryLanguageId,
    activeMasteryTab,
    selectedLanguageId,
    lastView: view,
    activeLessonTab,
    selectedGoalPath,
    completedBugHunts,
    completedMiniProjects,
    completedSandboxTasks,
    flashcardReviews,
    activeLabTab,
    activeLabChallengeId,
  };

  const earnedTokensRef = useRef<Record<string, EarnedTokenRecord>>(earnedTokens);
  earnedTokensRef.current = earnedTokens;

  const earnedAchievementsRef = useRef<Record<string, EarnedAchievementRecord>>(earnedAchievements);
  earnedAchievementsRef.current = earnedAchievements;

  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  const playgroundRef = useRef<PlaygroundStarter>(playgroundCode);
  playgroundRef.current = playgroundCode;

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudInitialLoaded, setCloudInitialLoaded] = useState(false);
  const [cloudSyncState, setCloudSyncState] = useState<CloudSyncState>('guest');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [ownerVaultOpen, setOwnerVaultOpen] = useState(false);

  const userRef = useRef<User | null>(null);
  userRef.current = user;
  const cloudDocExistsRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);
  const hydratingRef = useRef(false);

  const isOwnerAdmin = useMemo(() => isVerifiedOwnerAdmin(user), [user]);

  const clearBrowserWorkspaceCaches = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.playground);
      localStorage.removeItem(STORAGE_KEYS.ownerUid);
      const draftPrefix = 'codepath_grad_draft_';
      const labPrefix = 'codepath_lab_draft_';
      const videoPrefix = 'codepath_video_prog_';
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (
          key &&
          (key.startsWith(draftPrefix) ||
            key.startsWith(labPrefix) ||
            key.startsWith(videoPrefix))
        ) {
          localStorage.removeItem(key);
        }
      }
    } catch {
      // Ignore storage errors
    }
    clearWorkspaceSnapshot();
  };

  const resetLocalReactState = () => {
    const emptyProgress = createEmptyProgress();
    progressRef.current = emptyProgress;
    earnedTokensRef.current = {};
    earnedAchievementsRef.current = {};
    playgroundRef.current = playgroundTemplates.card;
    setCompletedLessons([]);
    setCompletedTrackVideos([]);
    setPassedTrackExams([]);
    setTrackExamScores({});
    setCompletedProjects([]);
    setReadLessons([]);
    setPassedExercises([]);
    setPassedSubExercises([]);
    setQuizScores({});
    setCompletionDates([]);
    setEarnedTokens({});
    setEarnedAchievements({});
    setActiveLessonId(lessons[0].id);
    setActiveProjectId(graduationProjects[0]?.id ?? 'grad-html');
    setActiveMasteryLanguageId(languages[0].id);
    setActiveMasteryTabState('video');
    setActiveLessonTabState('learn');
    setSelectedLanguageIdState(null);
    setSelectedGoalPathState('all');
    setCompletedBugHunts([]);
    setCompletedMiniProjects([]);
    setCompletedSandboxTasks([]);
    setFlashcardReviews({});
    setActiveLabTabState('bughunt');
    setActiveLabChallengeIdState(undefined);
    setViewState('landing');
    setPlaygroundCode(playgroundTemplates.card);
    clearBrowserWorkspaceCaches();
  };

  const applyMergedSnapshotToState = (
    merged: WorkspaceSnapshot,
    nextPlayground?: PlaygroundStarter,
    remotePrefs?: { lang?: Language; theme?: Theme; applyPrefs?: boolean }
  ) => {
    const p = merged.progress;
    const nextCompleted = p.completedLessons ?? [];
    const nextVideos = p.completedTrackVideos ?? [];
    const nextPassedExams = p.passedTrackExams ?? [];
    const nextExamScores = p.trackExamScores ?? {};
    const nextProjects = p.completedProjects ?? [];
    const nextRead = p.readLessons ?? [];
    const nextEx = p.passedExercises ?? [];
    const nextSubEx = p.passedSubExercises ?? [];
    const nextQuizScores = p.quizScores ?? {};
    const nextDates = sanitizeDateList(p.completionDates ?? []);

    const firstIncomplete =
      lessons.find((l) => !nextCompleted.includes(l.id))?.id ?? lessons[0].id;
    const safeLessonId =
      p.activeLessonId && isLessonUnlockedWith(p.activeLessonId, nextCompleted)
        ? p.activeLessonId
        : firstIncomplete;
    const safeProjectId = p.activeProjectId ?? graduationProjects[0]?.id ?? 'grad-html';
    const safeMasteryLangId =
      p.activeMasteryLanguageId && languages.some((l) => l.id === p.activeMasteryLanguageId)
        ? p.activeMasteryLanguageId
        : languages[0].id;
    const safeMasteryTab: MasteryTab =
      p.activeMasteryTab === 'exam' && nextVideos.includes(safeMasteryLangId) ? 'exam' : 'video';

    const lessonDone = nextCompleted.includes(safeLessonId);
    const lessonRead = lessonDone || nextRead.includes(safeLessonId);
    const lessonExDone = lessonDone || nextEx.includes(safeLessonId);
    let safeLessonTab: LessonTab = 'learn';
    if (p.activeLessonTab === 'assessment' && lessonExDone) {
      safeLessonTab = 'assessment';
    } else if (p.activeLessonTab === 'practice' && lessonRead) {
      safeLessonTab = 'practice';
    }

    const safeSelectedLang =
      p.selectedLanguageId &&
      isLanguageUnlockedWith(
        p.selectedLanguageId,
        nextCompleted,
        nextProjects,
        nextVideos,
        nextPassedExams
      )
        ? p.selectedLanguageId
        : null;

    const safeView: ResumableView =
      (p.lastView as string) === 'stack3d' ? 'landing' : (p.lastView ?? 'landing');
    const safeGoalPath: GoalPathId = p.selectedGoalPath ?? 'all';
    const safeLabTab: LabTab = p.activeLabTab ?? 'bughunt';

    progressRef.current = {
      ...p,
      completedLessons: nextCompleted,
      completedTrackVideos: nextVideos,
      passedTrackExams: nextPassedExams,
      trackExamScores: nextExamScores,
      completedProjects: nextProjects,
      readLessons: nextRead,
      passedExercises: nextEx,
      passedSubExercises: nextSubEx,
      quizScores: nextQuizScores,
      completionDates: nextDates,
      activeLessonId: safeLessonId,
      activeProjectId: safeProjectId,
      activeMasteryLanguageId: safeMasteryLangId,
      activeMasteryTab: safeMasteryTab,
      selectedLanguageId: safeSelectedLang,
      lastView: safeView,
      activeLessonTab: safeLessonTab,
      selectedGoalPath: safeGoalPath,
      activeLabTab: safeLabTab,
    };
    earnedTokensRef.current = merged.tokens;
    earnedAchievementsRef.current = merged.achievements;

    setCompletedLessons(nextCompleted);
    setCompletedTrackVideos(nextVideos);
    setPassedTrackExams(nextPassedExams);
    setTrackExamScores(nextExamScores);
    setCompletedProjects(nextProjects);
    setReadLessons(nextRead);
    setPassedExercises(nextEx);
    setPassedSubExercises(nextSubEx);
    setQuizScores(nextQuizScores);
    setCompletionDates(nextDates);
    setEarnedTokens(merged.tokens);
    setEarnedAchievements(merged.achievements);
    setActiveLessonId(safeLessonId);
    setActiveProjectId(safeProjectId);
    setActiveMasteryLanguageId(safeMasteryLangId);
    setActiveMasteryTabState(safeMasteryTab);
    setActiveLessonTabState(safeLessonTab);
    setSelectedLanguageIdState(safeSelectedLang);
    setSelectedGoalPathState(safeGoalPath);
    setActiveLabTabState(safeLabTab);
    setActiveLabChallengeIdState(p.activeLabChallengeId);
    setViewState(safeView);

    if (p.completedBugHunts) setCompletedBugHunts(p.completedBugHunts);
    if (p.completedMiniProjects) setCompletedMiniProjects(p.completedMiniProjects);
    if (p.completedSandboxTasks) setCompletedSandboxTasks(p.completedSandboxTasks);
    if (p.flashcardReviews) setFlashcardReviews(p.flashcardReviews);

    if (nextPlayground && nextPlayground.html) {
      playgroundRef.current = nextPlayground;
      setPlaygroundCode(nextPlayground);
      try {
        localStorage.setItem(STORAGE_KEYS.playground, JSON.stringify(nextPlayground));
      } catch {
        // Ignore storage errors
      }
    }

    if (remotePrefs?.applyPrefs) {
      if (remotePrefs.lang === 'en' || remotePrefs.lang === 'ar') {
        langRef.current = remotePrefs.lang;
        setLangState(remotePrefs.lang);
      }
      if (remotePrefs.theme === 'light' || remotePrefs.theme === 'dark') {
        themeRef.current = remotePrefs.theme;
        setThemeState(remotePrefs.theme);
      }
    }

    saveWorkspaceSnapshot({
      progress: progressRef.current,
      tokens: merged.tokens,
      achievements: merged.achievements,
    });
  };

  const syncCurrentWorkspaceToCloud = async (targetUser?: User | null) => {
    const activeUser = targetUser ?? userRef.current;
    if (!activeUser) {
      setCloudSyncState('guest');
      return;
    }
    if (!activeUser.emailVerified) {
      setCloudSyncState('unverified');
      return;
    }

    setCloudSyncState('syncing');
    try {
      await saveUserWorkspace({
        user: activeUser,
        lang: langRef.current,
        theme: themeRef.current,
        snapshot: {
          progress: progressRef.current,
          tokens: earnedTokensRef.current,
          achievements: earnedAchievementsRef.current,
        },
        playgroundCode: playgroundRef.current,
        existsInCloud: cloudDocExistsRef.current,
      });
      cloudDocExistsRef.current = true;
      await syncLocalDraftsToFirestore(activeUser.uid);
      setCloudSyncState('synced');
    } catch (error) {
      console.error('Cloud sync failed:', error);
      setCloudSyncState('error');
    }
  };

  const scheduleCloudSync = () => {
    if (hydratingRef.current) return;
    const activeUser = userRef.current;
    if (!activeUser || !activeUser.emailVerified) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      syncTimerRef.current = null;
      void syncCurrentWorkspaceToCloud(userRef.current);
    }, 1200);
  };

  const hydrateFromCloud = async (nextUser: User) => {
    if (!nextUser.emailVerified) {
      setCloudSyncState('unverified');
      setCloudInitialLoaded(true);
      return;
    }

    hydratingRef.current = true;
    setCloudInitialLoaded(false);
    setCloudSyncState('syncing');
    try {
      let storedOwnerUid: string | null = null;
      try {
        storedOwnerUid = localStorage.getItem(STORAGE_KEYS.ownerUid);
      } catch {
        storedOwnerUid = null;
      }

      const isDifferentAccount = Boolean(storedOwnerUid && storedOwnerUid !== nextUser.uid);
      if (isDifferentAccount) {
        resetLocalReactState();
      }

      const [remoteDoc, remoteDrafts] = await Promise.all([
        fetchUserWorkspace(nextUser.uid),
        fetchUserDrafts(nextUser.uid),
      ]);

      if (remoteDoc) {
        cloudDocExistsRef.current = true;
        applyRemoteVideoProgressToLocal(remoteDoc.videoProgress, isDifferentAccount);
        applyRemoteDraftsToLocal(remoteDrafts, isDifferentAccount);
        const localSnapshot: WorkspaceSnapshot = {
          progress: progressRef.current,
          tokens: earnedTokensRef.current,
          achievements: earnedAchievementsRef.current,
        };
        const merged = mergeSnapshots(localSnapshot, remoteDoc);
        const mergedPlayground =
          playgroundRef.current.html === playgroundTemplates.card.html &&
          remoteDoc.playgroundCode?.html
            ? remoteDoc.playgroundCode
            : playgroundRef.current;
        applyMergedSnapshotToState(merged, mergedPlayground, {
          lang: remoteDoc.lang,
          theme: remoteDoc.theme,
          applyPrefs: isDifferentAccount || !storedOwnerUid,
        });
      } else {
        cloudDocExistsRef.current = false;
      }

      try {
        localStorage.setItem(STORAGE_KEYS.ownerUid, nextUser.uid);
      } catch {
        // Ignore storage errors
      }

      await saveUserWorkspace({
        user: nextUser,
        lang: langRef.current,
        theme: themeRef.current,
        snapshot: {
          progress: progressRef.current,
          tokens: earnedTokensRef.current,
          achievements: earnedAchievementsRef.current,
        },
        playgroundCode: playgroundRef.current,
        existsInCloud: cloudDocExistsRef.current,
      });
      cloudDocExistsRef.current = true;
      await syncLocalDraftsToFirestore(nextUser.uid);
      setCloudSyncState('synced');
    } catch (error) {
      console.error('Firebase hydration failed:', error);
      setCloudSyncState('error');
    } finally {
      hydratingRef.current = false;
      setCloudInitialLoaded(true);
    }
  };

  useEffect(() => {
    void getRedirectResult(auth).catch((err) => {
      console.warn('Google redirect sign-in check:', err);
    });
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      userRef.current = nextUser;
      setAuthReady(true);
      if (!nextUser) {
        cloudDocExistsRef.current = false;
        setOwnerVaultOpen(false);
        setCloudSyncState('guest');
        setCloudInitialLoaded(true);
        return;
      }
      if (!nextUser.emailVerified) {
        cloudDocExistsRef.current = false;
        setCloudSyncState('unverified');
        setCloudInitialLoaded(true);
        return;
      }
      void hydrateFromCloud(nextUser);
    });
    return () => {
      unsubscribe();
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, []);

  const signOutUser = async () => {
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    cloudDocExistsRef.current = false;
    setOwnerVaultOpen(false);
    setAuthModalOpen(false);
    await signOut(auth);
    resetLocalReactState();
    setCloudSyncState('guest');
  };

  const syncNow = async () => {
    await syncCurrentWorkspaceToCloud(userRef.current);
  };

  const notifyCloudDirty = () => {
    scheduleCloudSync();
  };

  const refreshAuthUser = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    setUser(refreshed);
    userRef.current = refreshed;
    if (refreshed.emailVerified) {
      await hydrateFromCloud(refreshed);
    }
  };

  // Normalize old /signin URL if present
  useEffect(() => {
    if (window.location.pathname.replace(/\/+$/, '') === '/signin') {
      window.history.replaceState({}, '', '/');
    }
  }, []);

  // Keep today's local date synced if the tab remains open across midnight
  useEffect(() => {
    const syncDay = () => {
      const next = getLocalDateKey();
      setTodayKey((prev) => (prev === next ? prev : next));
    };
    const intervalId = window.setInterval(syncDay, 60_000);
    window.addEventListener('focus', syncDay);
    document.addEventListener('visibilitychange', syncDay);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncDay);
      document.removeEventListener('visibilitychange', syncDay);
    };
  }, []);

  const persistSnapshotNow = (
    nextProgress: WorkspaceProgressPayload,
    nextTokens: Record<string, EarnedTokenRecord> = earnedTokensRef.current,
    nextAchievements: Record<string, EarnedAchievementRecord> = earnedAchievementsRef.current
  ) => {
    saveWorkspaceSnapshot({
      progress: nextProgress,
      tokens: nextTokens,
      achievements: nextAchievements,
    });
    scheduleCloudSync();
  };

  const setView = (nextView: AppView) => {
    setOwnerVaultOpen(false);
    setViewState(nextView);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      lastView: nextView as ResumableView,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const setSelectedLanguageId = (languageId: string | null) => {
    setSelectedLanguageIdState(languageId);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedLanguageId: languageId,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const setActiveLessonTab = (nextTab: LessonTab) => {
    setActiveLessonTabState(nextTab);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      activeLessonTab: nextTab,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  // Sync language direction and document lang
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  // Sync dark mode class on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const streakStats = useMemo(() => {
    void todayKey;
    return calculateStreakStats(completionDates);
  }, [completionDates, todayKey]);

  // Automatically unlock and persist Milestone Achievements when criteria are met
  useEffect(() => {
    const qualified = computeQualifiedAchievements({
      completedLessons,
      completedProjects,
      longestStreak: streakStats.longestStreak,
      currentStreak: streakStats.currentStreak,
    });

    const newlyUnlocked = qualified.filter((spec) => !earnedAchievementsRef.current[spec.id]);
    if (newlyUnlocked.length === 0) return;

    const nowIso = new Date().toISOString();
    const nextAchievements = { ...earnedAchievementsRef.current };
    for (const spec of newlyUnlocked) {
      if (!nextAchievements[spec.id]) {
        nextAchievements[spec.id] = {
          uid: 'local',
          achievementId: spec.id,
          category: spec.category,
          tier: spec.tier,
          earnedAt: nowIso,
        };
      }
    }

    earnedAchievementsRef.current = nextAchievements;
    setEarnedAchievements(nextAchievements);
    persistSnapshotNow(progressRef.current, earnedTokensRef.current, nextAchievements);
  }, [completedLessons, completedProjects, streakStats.longestStreak, streakStats.currentStreak]);

  const setLang = (next: Language) => {
    setLangState(next);
    langRef.current = next;
    scheduleCloudSync();
  };
  const toggleLang = () =>
    setLangState((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      langRef.current = next;
      scheduleCloudSync();
      return next;
    });
  const setTheme = (next: Theme) => {
    setThemeState(next);
    themeRef.current = next;
    scheduleCloudSync();
  };
  const toggleTheme = () =>
    setThemeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      themeRef.current = next;
      scheduleCloudSync();
      return next;
    });

  const isLanguageUnlocked = (languageId: string) =>
    isLanguageUnlockedWith(
      languageId,
      completedLessons,
      completedProjects,
      completedTrackVideos,
      passedTrackExams
    );

  const isTrackVideoUnlocked = (languageId: string) =>
    UNLOCK_VIDEOS_PREVIEW_ONLY
      ? languages.some((l) => l.id === languageId)
      : isLanguageUnlocked(languageId) && areTrackLessonsDoneWith(languageId, completedLessons);

  const isTrackVideoWatched = (languageId: string) =>
    completedTrackVideos.includes(languageId);

  const isTrackExamUnlocked = (languageId: string) =>
    isLanguageUnlocked(languageId) &&
    areTrackLessonsDoneWith(languageId, completedLessons) &&
    isTrackVideoWatched(languageId);

  const isTrackExamPassed = (languageId: string) => passedTrackExams.includes(languageId);

  const isProjectUnlocked = (languageId: string) =>
    isLanguageUnlocked(languageId) &&
    isProjectUnlockedWith(languageId, completedLessons, completedTrackVideos);

  const isProjectCompleted = (languageId: string) => {
    const proj = getGraduationProjectForLanguage(languageId);
    return proj ? completedProjects.includes(proj.id) : false;
  };

  const setActiveMasteryTab = (nextTab: MasteryTab) => {
    setActiveMasteryTabState(nextTab);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      activeMasteryTab: nextTab,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const openTrackMastery = (languageId: string, tab: MasteryTab = 'video') => {
    if (!isTrackVideoUnlocked(languageId)) {
      return;
    }
    const safeTab: MasteryTab =
      tab === 'exam' && !isTrackExamUnlocked(languageId) ? 'video' : tab;
    setSelectedLanguageIdState(languageId);
    setActiveMasteryLanguageId(languageId);
    setActiveMasteryTabState(safeTab);
    setViewState('track-mastery');
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedLanguageId: languageId,
      activeMasteryLanguageId: languageId,
      activeMasteryTab: safeTab,
      lastView: 'track-mastery',
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLanguage = (languageId: string) => {
    if (!isLanguageUnlocked(languageId)) {
      return;
    }
    setSelectedLanguageIdState(languageId);
    setViewState('roadmap');
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedLanguageId: languageId,
      lastView: 'roadmap',
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGraduationProject = (languageId: string) => {
    if (!isProjectUnlocked(languageId)) {
      return;
    }
    const proj = getGraduationProjectForLanguage(languageId);
    if (!proj) return;
    setSelectedLanguageIdState(languageId);
    setActiveProjectId(proj.id);
    setViewState('graduation');
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedLanguageId: languageId,
      activeProjectId: proj.id,
      lastView: 'graduation',
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLessonUnlocked = (lessonId: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return false;
    if (!isLanguageUnlocked(lesson.languageId)) return false;
    return isLessonUnlockedWith(lessonId, completedLessons);
  };

  const openLesson = (lessonId: string) => {
    if (!isLessonUnlocked(lessonId)) {
      return;
    }
    const targetLesson = lessons.find((l) => l.id === lessonId);
    const nextLangId = targetLesson ? targetLesson.languageId : selectedLanguageId;
    const isSameLesson = lessonId === activeLessonId;
    const nextTab: LessonTab = isSameLesson ? activeLessonTab : 'learn';

    if (targetLesson) {
      setSelectedLanguageIdState(targetLesson.languageId);
    }
    setActiveLessonId(lessonId);
    if (!isSameLesson) {
      setActiveLessonTabState('learn');
    }
    setViewState('lesson');
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedLanguageId: nextLangId,
      activeLessonId: lessonId,
      activeLessonTab: nextTab,
      lastView: 'lesson',
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mintTokenIntoMap = (
    currentTokens: Record<string, EarnedTokenRecord>,
    lessonId: string
  ): Record<string, EarnedTokenRecord> => {
    if (currentTokens[lessonId]) return currentTokens;
    const spec = getTokenForLesson(lessonId);
    if (!spec) return currentTokens;
    return {
      ...currentTokens,
      [lessonId]: {
        uid: 'local',
        lessonId,
        tokenCode: spec.tokenCode,
        languageId: spec.languageId,
        order: spec.index,
        earnedAt: new Date().toISOString(),
      },
    };
  };

  const revokeTokenFromMap = (
    currentTokens: Record<string, EarnedTokenRecord>,
    lessonId: string
  ): Record<string, EarnedTokenRecord> => {
    if (!currentTokens[lessonId]) return currentTokens;
    const copy = { ...currentTokens };
    delete copy[lessonId];
    return copy;
  };

  const markLessonComplete = (lessonId: string) => {
    const cur = progressRef.current;
    const alreadyDone = cur.completedLessons.includes(lessonId);
    const nextCompleted = alreadyDone ? cur.completedLessons : [...cur.completedLessons, lessonId];
    const currentDayKey = getLocalDateKey();
    const nextDates = !alreadyDone
      ? sanitizeDateList([currentDayKey, ...cur.completionDates])
      : cur.completionDates;
    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      completedLessons: nextCompleted,
      completionDates: nextDates,
    };
    const nextTokens = mintTokenIntoMap(earnedTokensRef.current, lessonId);

    progressRef.current = nextProgress;
    earnedTokensRef.current = nextTokens;
    setCompletedLessons(nextCompleted);
    if (nextDates !== cur.completionDates) {
      setCompletionDates(nextDates);
    }
    setEarnedTokens(nextTokens);
    persistSnapshotNow(nextProgress, nextTokens);
  };

  const markTrackVideoWatched = (languageId: string) => {
    const cur = progressRef.current;
    const currentVideos = cur.completedTrackVideos ?? [];
    if (currentVideos.includes(languageId)) return;
    const nextVideos = [...currentVideos, languageId];
    const currentDayKey = getLocalDateKey();
    const nextDates = sanitizeDateList([currentDayKey, ...cur.completionDates]);
    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      completedTrackVideos: nextVideos,
      completionDates: nextDates,
    };
    progressRef.current = nextProgress;
    setCompletedTrackVideos(nextVideos);
    if (nextDates !== cur.completionDates) {
      setCompletionDates(nextDates);
    }
    persistSnapshotNow(nextProgress);
  };

  const recordTrackExamScore = (languageId: string, scorePercent: number) => {
    const cur = progressRef.current;
    const prevScores = cur.trackExamScores ?? {};
    const nextScores: Record<string, number> = {
      ...prevScores,
      [languageId]: Math.max(prevScores[languageId] ?? 0, scorePercent),
    };
    const prevPassed = cur.passedTrackExams ?? [];
    const shouldPass =
      scorePercent >= TRACK_EXAM_PASS_PERCENT && !prevPassed.includes(languageId);
    const nextPassed = shouldPass ? [...prevPassed, languageId] : prevPassed;
    const currentDayKey = getLocalDateKey();
    const nextDates = shouldPass
      ? sanitizeDateList([currentDayKey, ...cur.completionDates])
      : cur.completionDates;
    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      trackExamScores: nextScores,
      passedTrackExams: nextPassed,
      completionDates: nextDates,
    };
    progressRef.current = nextProgress;
    setTrackExamScores(nextScores);
    if (shouldPass) {
      setPassedTrackExams(nextPassed);
      setCompletionDates(nextDates);
    }
    persistSnapshotNow(nextProgress);
  };

  const markProjectComplete = (projectId: string) => {
    const cur = progressRef.current;
    const currentProjects = cur.completedProjects ?? [];
    const alreadyDone = currentProjects.includes(projectId);
    const nextProjects = alreadyDone ? currentProjects : [...currentProjects, projectId];
    const currentDayKey = getLocalDateKey();
    const nextDates = !alreadyDone
      ? sanitizeDateList([currentDayKey, ...cur.completionDates])
      : cur.completionDates;
    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      completedProjects: nextProjects,
      completionDates: nextDates,
    };
    progressRef.current = nextProgress;
    if (!alreadyDone) {
      setCompletedProjects(nextProjects);
    }
    if (nextDates !== cur.completionDates) {
      setCompletionDates(nextDates);
    }
    persistSnapshotNow(nextProgress);
  };

  const toggleLessonComplete = (lessonId: string) => {
    const cur = progressRef.current;
    const isCurrentlyCompleted = cur.completedLessons.includes(lessonId);
    const nextCompleted = isCurrentlyCompleted
      ? cur.completedLessons.filter((id) => id !== lessonId)
      : [...cur.completedLessons, lessonId];
    const currentDayKey = getLocalDateKey();
    const nextDates = !isCurrentlyCompleted
      ? sanitizeDateList([currentDayKey, ...cur.completionDates])
      : cur.completionDates;

    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      completedLessons: nextCompleted,
      completionDates: nextDates,
    };
    const nextTokens = isCurrentlyCompleted
      ? revokeTokenFromMap(earnedTokensRef.current, lessonId)
      : mintTokenIntoMap(earnedTokensRef.current, lessonId);

    progressRef.current = nextProgress;
    earnedTokensRef.current = nextTokens;
    setCompletedLessons(nextCompleted);
    if (nextDates !== cur.completionDates) {
      setCompletionDates(nextDates);
    }
    setEarnedTokens(nextTokens);
    persistSnapshotNow(nextProgress, nextTokens);
  };

  const markLessonRead = (lessonId: string) => {
    const cur = progressRef.current;
    if (cur.readLessons.includes(lessonId)) return;
    const nextRead = [...cur.readLessons, lessonId];
    const nextProgress: WorkspaceProgressPayload = { ...cur, readLessons: nextRead };
    progressRef.current = nextProgress;
    setReadLessons(nextRead);
    persistSnapshotNow(nextProgress);
  };

  const isLessonRead = (lessonId: string) =>
    readLessons.includes(lessonId) || completedLessons.includes(lessonId);

  const markExercisePassed = (lessonId: string) => {
    const cur = progressRef.current;
    if (cur.passedExercises.includes(lessonId)) return;
    const nextExercises = [...cur.passedExercises, lessonId];
    const nextProgress: WorkspaceProgressPayload = { ...cur, passedExercises: nextExercises };
    progressRef.current = nextProgress;
    setPassedExercises(nextExercises);
    persistSnapshotNow(nextProgress);
  };

  const isExercisePassed = (lessonId: string) =>
    passedExercises.includes(lessonId) || completedLessons.includes(lessonId);

  const markSubExercisePassed = (lessonId: string, stepIndex: 1 | 2) => {
    const cur = progressRef.current;
    const key = `${lessonId}:${stepIndex}`;
    const currentSubs = cur.passedSubExercises ?? [];
    const nextSubs = currentSubs.includes(key) ? currentSubs : [...currentSubs, key];

    const targetLesson = lessons.find((l) => l.id === lessonId);
    const requiresTwo = Boolean(targetLesson?.exercises && targetLesson.exercises.length >= 2);
    const bothDone = requiresTwo
      ? nextSubs.includes(`${lessonId}:1`) && nextSubs.includes(`${lessonId}:2`)
      : true;

    const nextExercises =
      bothDone && !cur.passedExercises.includes(lessonId)
        ? [...cur.passedExercises, lessonId]
        : cur.passedExercises;

    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      passedSubExercises: nextSubs,
      passedExercises: nextExercises,
    };
    progressRef.current = nextProgress;
    if (nextSubs !== currentSubs) {
      setPassedSubExercises(nextSubs);
    }
    if (nextExercises !== cur.passedExercises) {
      setPassedExercises(nextExercises);
    }
    persistSnapshotNow(nextProgress);
  };

  const isSubExercisePassed = (lessonId: string, stepIndex: 1 | 2) =>
    completedLessons.includes(lessonId) ||
    passedExercises.includes(lessonId) ||
    passedSubExercises.includes(`${lessonId}:${stepIndex}`);

  const recordQuizScore = (lessonId: string, scorePercent: number) => {
    const cur = progressRef.current;
    const nextScores: Record<string, number> = {
      ...cur.quizScores,
      [lessonId]: Math.max(cur.quizScores[lessonId] ?? 0, scorePercent),
    };
    const shouldComplete = scorePercent >= 70 && !cur.completedLessons.includes(lessonId);
    const nextCompleted = shouldComplete
      ? [...cur.completedLessons, lessonId]
      : cur.completedLessons;
    const currentDayKey = getLocalDateKey();
    const nextDates = shouldComplete
      ? sanitizeDateList([currentDayKey, ...cur.completionDates])
      : cur.completionDates;

    const nextProgress: WorkspaceProgressPayload = {
      ...cur,
      quizScores: nextScores,
      completedLessons: nextCompleted,
      completionDates: nextDates,
    };
    const nextTokens = shouldComplete
      ? mintTokenIntoMap(earnedTokensRef.current, lessonId)
      : earnedTokensRef.current;

    progressRef.current = nextProgress;
    earnedTokensRef.current = nextTokens;
    setQuizScores(nextScores);
    if (shouldComplete) {
      setCompletedLessons(nextCompleted);
      setCompletionDates(nextDates);
      setEarnedTokens(nextTokens);
    }
    persistSnapshotNow(nextProgress, nextTokens);
  };

  const savePlaygroundCode = (codeToSave?: PlaygroundStarter) => {
    const payload = codeToSave ?? playgroundCode;
    playgroundRef.current = payload;
    try {
      localStorage.setItem(STORAGE_KEYS.playground, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    scheduleCloudSync();
  };

  const loadStarterInPlayground = (starter: PlaygroundStarter) => {
    setPlaygroundCode(starter);
    savePlaygroundCode(starter);
    setView('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setSelectedGoalPath = (pathId: GoalPathId) => {
    setSelectedGoalPathState(pathId);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      selectedGoalPath: pathId,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const markBugHuntCompleted = (challengeId: string) => {
    const cur = progressRef.current;
    const list = cur.completedBugHunts ?? [];
    if (list.includes(challengeId)) return;
    const nextList = [...list, challengeId];
    const nextProgress: WorkspaceProgressPayload = { ...cur, completedBugHunts: nextList };
    progressRef.current = nextProgress;
    setCompletedBugHunts(nextList);
    persistSnapshotNow(nextProgress);
  };

  const markMiniProjectCompleted = (projectId: string) => {
    const cur = progressRef.current;
    const list = cur.completedMiniProjects ?? [];
    if (list.includes(projectId)) return;
    const nextList = [...list, projectId];
    const nextProgress: WorkspaceProgressPayload = { ...cur, completedMiniProjects: nextList };
    progressRef.current = nextProgress;
    setCompletedMiniProjects(nextList);
    persistSnapshotNow(nextProgress);
  };

  const markSandboxTaskCompleted = (taskId: string) => {
    const cur = progressRef.current;
    const list = cur.completedSandboxTasks ?? [];
    if (list.includes(taskId)) return;
    const nextList = [...list, taskId];
    const nextProgress: WorkspaceProgressPayload = { ...cur, completedSandboxTasks: nextList };
    progressRef.current = nextProgress;
    setCompletedSandboxTasks(nextList);
    persistSnapshotNow(nextProgress);
  };

  const reviewFlashcard = (cardId: string, rating: FlashcardRating) => {
    const cur = progressRef.current;
    const existing = cur.flashcardReviews ?? {};
    const nextRecord = scheduleFlashcardReview(existing[cardId], cardId, rating);
    const nextMap = { ...existing, [cardId]: nextRecord };
    const nextProgress: WorkspaceProgressPayload = { ...cur, flashcardReviews: nextMap };
    progressRef.current = nextProgress;
    setFlashcardReviews(nextMap);
    persistSnapshotNow(nextProgress);
  };

  const resetFlashcards = () => {
    const cur = progressRef.current;
    const nextProgress: WorkspaceProgressPayload = { ...cur, flashcardReviews: {} };
    progressRef.current = nextProgress;
    setFlashcardReviews({});
    persistSnapshotNow(nextProgress);
  };

  const setActiveLabTab = (tab: LabTab) => {
    setActiveLabTabState(tab);
    const nextProgress: WorkspaceProgressPayload = { ...progressRef.current, activeLabTab: tab };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const setActiveLabChallengeId = (id: string | undefined) => {
    setActiveLabChallengeIdState(id);
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      activeLabChallengeId: id,
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
  };

  const openLabTab = (tab: LabTab, challengeId?: string) => {
    setActiveLabTabState(tab);
    if (challengeId !== undefined) {
      setActiveLabChallengeIdState(challengeId);
    }
    setViewState('lab');
    const nextProgress: WorkspaceProgressPayload = {
      ...progressRef.current,
      activeLabTab: tab,
      activeLabChallengeId: challengeId !== undefined ? challengeId : progressRef.current.activeLabChallengeId,
      lastView: 'lab',
    };
    progressRef.current = nextProgress;
    persistSnapshotNow(nextProgress);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetProgress = () => {
    resetLocalReactState();
    if (userRef.current) {
      try {
        localStorage.setItem(STORAGE_KEYS.ownerUid, userRef.current.uid);
      } catch {
        // Ignore storage errors
      }
    }
    scheduleCloudSync();
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        t: translations[lang],
        view,
        setView,
        selectedLanguageId,
        setSelectedLanguageId,
        openLanguage,
        isLanguageUnlocked,
        activeLessonId,
        activeLessonTab,
        setActiveLessonTab,
        openLesson,
        isLessonUnlocked,
        completedLessons,
        toggleLessonComplete,
        markLessonComplete,
        completedProjects,
        activeProjectId,
        openGraduationProject,
        markProjectComplete,
        isProjectUnlocked,
        isProjectCompleted,
        completedTrackVideos,
        passedTrackExams,
        trackExamScores,
        activeMasteryLanguageId,
        activeMasteryTab,
        setActiveMasteryTab,
        openTrackMastery,
        isTrackVideoUnlocked,
        isTrackVideoWatched,
        markTrackVideoWatched,
        isTrackExamUnlocked,
        isTrackExamPassed,
        recordTrackExamScore,
        readLessons,
        markLessonRead,
        isLessonRead,
        passedExercises,
        markExercisePassed,
        isExercisePassed,
        passedSubExercises,
        markSubExercisePassed,
        isSubExercisePassed,
        quizScores,
        recordQuizScore,
        completionDates,
        streakStats,
        earnedTokens,
        earnedAchievements,
        playgroundCode,
        setPlaygroundCode,
        savePlaygroundCode,
        loadStarterInPlayground,
        selectedGoalPath,
        setSelectedGoalPath,
        completedBugHunts,
        markBugHuntCompleted,
        completedMiniProjects,
        markMiniProjectCompleted,
        completedSandboxTasks,
        markSandboxTaskCompleted,
        flashcardReviews,
        reviewFlashcard,
        resetFlashcards,
        activeLabTab,
        setActiveLabTab,
        activeLabChallengeId,
        setActiveLabChallengeId,
        openLabTab,
        resetProgress,
        user,
        authReady,
        cloudInitialLoaded,
        isOwnerAdmin,
        cloudSyncState,
        authModalOpen,
        setAuthModalOpen,
        ownerVaultOpen,
        setOwnerVaultOpen,
        signOutUser,
        syncNow,
        refreshAuthUser,
        notifyCloudDirty,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
