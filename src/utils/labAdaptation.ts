import { chapters, languages, lessons } from '../data/curriculum';
import { FlashcardSpec } from '../data/flashcards';
import { VisualizerId } from '../data/learningPaths';
import { SandboxChallengeSpec } from '../data/practiceLabData';
import { Chapter, LanguageCourse, Lesson, LocalizedText, PlaygroundStarter } from '../data/types';

export type LabScopeMode = 'chapter' | 'synced' | 'all';
export type CurriculumFitTier = 'exact-lesson' | 'current-chapter' | 'ready' | 'ahead';

export interface ContextualVisualizerRecommendation {
  id: VisualizerId;
  eventLoopScenarioIdx: number;
  httpMethod: 'GET' | 'POST' | 'DELETE';
  httpPath: string;
  boxSizing: 'border-box' | 'content-box';
  specificityPair?: [string, string];
  reason: LocalizedText;
}

export interface PracticeLabFocusOptions {
  focusChapterId?: string;
  preferActiveLesson?: boolean;
}

export interface PracticeLabContext {
  currentLesson: Lesson;
  currentChapter: Chapter;
  currentLanguage: LanguageCourse;
  activeLesson: Lesson;
  activeChapter: Chapter;
  activeLanguage: LanguageCourse;
  reachedLesson: Lesson;
  reachedChapter: Chapter;
  reachedLanguage: LanguageCourse;
  frontierLesson: Lesson;
  frontierChapter: Chapter;
  frontierLanguage: LanguageCourse;
  unlockedChapters: Chapter[];
  chapterLessons: Lesson[];
  chapterCompletedCount: number;
  chapterTotalCount: number;
  maxReachedLessonIndex: number;
  maxReachedChapterIndex: number;
  completedCount: number;
  totalLessons: number;
  progressPercent: number;
  isViewingReachedFrontier: boolean;
  recommendedLessonStarter: PlaygroundStarter;
  recommendedVisualizer: ContextualVisualizerRecommendation;
  recommendedTemplateId: 'card' | 'layout' | 'counter' | 'api';
}

export interface EnrichedChallenge {
  challenge: SandboxChallengeSpec;
  tier: CurriculumFitTier;
  unlockChapter: Chapter;
  unlockLanguage: LanguageCourse;
}

const chapterIndexMap = new Map<string, number>();
chapters.forEach((ch, idx) => chapterIndexMap.set(ch.id, idx));

function getChapterById(id: string): Chapter {
  return chapters.find((c) => c.id === id) ?? chapters[0];
}

function getLanguageById(id: string): LanguageCourse {
  return languages.find((l) => l.id === id) ?? languages[0];
}

export function buildStarterFromLesson(lesson: Lesson): PlaygroundStarter {
  const base = lesson.exercises?.[0]?.starter ?? lesson.starterCode;
  return {
    html: base?.html ?? '',
    css: base?.css ?? '',
    js: base?.js ?? '',
  };
}

function buildVisualizerRecommendation(
  lesson: Lesson,
  chapter: Chapter,
  language: LanguageCourse
): ContextualVisualizerRecommendation {
  // Backend track -> HTTP Lifecycle
  if (language.id === 'backend') {
    const chIdx = chapterIndexMap.get(chapter.id) ?? 0;
    const isCrudOrLater = chIdx >= (chapterIndexMap.get('backend-ch-02') ?? 0);
    const isDbOrLater = chIdx >= (chapterIndexMap.get('backend-ch-03') ?? 0);
    const httpPath = isDbOrLater ? '/api/notes' : '/api/courses';

    return {
      id: 'http-lifecycle',
      eventLoopScenarioIdx: 1,
      httpMethod: isCrudOrLater ? 'POST' : 'GET',
      httpPath,
      boxSizing: 'border-box',
      reason: {
        en: isDbOrLater
          ? `Synced to ${language.name} · Ch ${chapter.number}: trace ${httpPath} requests from Express validation through parameterized SQL queries.`
          : `Synced to ${language.name} · Ch ${chapter.number}: trace ${isCrudOrLater ? 'POST JSON payloads, middleware, and 201/400 status codes' : 'HTTP methods, headers, and status responses'}.`,
        ar: isDbOrLater
          ? `متزامن مع ${language.name} · شابتر ${chapter.number}: تتبّع طلبات ${httpPath} من التحقق في Express إلى استعلامات SQL المحمية.`
          : `متزامن مع ${language.name} · شابتر ${chapter.number}: تتبّع ${isCrudOrLater ? 'طلبات POST وبيانات JSON ورموز الحالة 201/400' : 'طلبات HTTP والترويسات ورموز الاستجابة'}.`,
      },
    };
  }

  // React Track
  if (language.id === 'react') {
    if (chapter.id === 'react-ch-05' || lesson.id === 'react-05-01') {
      return {
        id: 'http-lifecycle',
        eventLoopScenarioIdx: 2,
        httpMethod: 'GET',
        httpPath: '/api/courses',
        boxSizing: 'border-box',
        reason: {
          en: `Synced to ${lesson.title.en}: trace how React effects dispatch fetch(), inspect res.ok, and recover cleanly on 404/500 errors.`,
          ar: `متزامن مع درس ${lesson.title.ar}: تتبّع كيف يرسل fetch() داخل React الطلب ويفحص res.ok ويعالج الأخطاء.`,
        },
      };
    }

    return {
      id: 'event-loop',
      eventLoopScenarioIdx: 2,
      httpMethod: 'GET',
      httpPath: '/api/courses',
      boxSizing: 'border-box',
      reason: {
        en: `Synced to ${language.name} · Ch ${chapter.number}: step through React state updates, synchronous render, DOM commit, and post-paint useEffect execution.`,
        ar: `متزامن مع ${language.name} · شابتر ${chapter.number}: تتبّع تحديث حالة React ثم إعادة التصيير ثم تنفيذ useEffect.`,
      },
    };
  }

  // JS Async / Fetch
  if (chapter.id === 'js-ch-04' || chapter.id === 'js-ch-05') {
    const isFetchLesson = lesson.id === 'js-04-03';
    if (isFetchLesson) {
      return {
        id: 'http-lifecycle',
        eventLoopScenarioIdx: 1,
        httpMethod: 'GET',
        httpPath: '/api/courses',
        boxSizing: 'border-box',
        reason: {
          en: `Synced to ${lesson.title.en}: step through how fetch() sends requests, inspects res.ok, and handles 404/500 responses.`,
          ar: `متزامن مع درس ${lesson.title.ar}: شاهد كيف يرسل fetch() الطلب ويفحص res.ok ويعالج أخطاء 404/500.`,
        },
      };
    }

    const useAsyncAwaitScenario = lesson.id !== 'js-04-01';
    return {
      id: 'event-loop',
      eventLoopScenarioIdx: useAsyncAwaitScenario ? 1 : 0,
      httpMethod: 'GET',
      httpPath: '/api/courses',
      boxSizing: 'border-box',
      reason: {
        en: `Synced to ${language.name} · Ch ${chapter.number}: watch Call Stack frames, Promise Microtasks, and Task Queue order in real time.`,
        ar: `متزامن مع ${language.name} · شابتر ${chapter.number}: راقب ترتيب تنفيذ المكدس والمهام الدقيقة Microtasks والطابور خطوة بخطوة.`,
      },
    };
  }

  // JavaScript Ch 01–03
  if (language.id === 'javascript') {
    return {
      id: 'event-loop',
      eventLoopScenarioIdx: 0,
      httpMethod: 'GET',
      httpPath: '/api/courses',
      boxSizing: 'border-box',
      reason: {
        en: `Synced to ${language.name} · Ch ${chapter.number}: build a crisp mental model of the JS Call Stack and execution queue.`,
        ar: `متزامن مع ${language.name} · شابتر ${chapter.number}: افهم طريقة عمل مكدس تنفيذ JavaScript وطابور المهام مبكراً.`,
      },
    };
  }

  // CSS Track
  if (language.id === 'css') {
    const isBoxChapter = chapter.id === 'css-ch-02';
    const isCascadeChapter = chapter.id === 'css-ch-01';
    return {
      id: 'box-model',
      eventLoopScenarioIdx: 0,
      httpMethod: 'GET',
      httpPath: '/api/courses',
      boxSizing: isBoxChapter ? 'content-box' : 'border-box',
      specificityPair: isCascadeChapter
        ? ['.btn.primary', 'button#submit']
        : ['#nav a', 'header nav ul li a.active'],
      reason: {
        en: isCascadeChapter
          ? `Synced to CSS · Ch ${chapter.number}: compare selector specificity tuples (ID, Class, Element) live.`
          : `Synced to CSS · Ch ${chapter.number}: toggle content-box vs border-box and adjust padding, border, and margin live.`,
        ar: isCascadeChapter
          ? `متزامن مع CSS · شابتر ${chapter.number}: قارن أولوية محددات CSS مباشرة.`
          : `متزامن مع CSS · شابتر ${chapter.number}: بدّل بين content-box و border-box ولاحظ تغير الحجم فوراً.`,
      },
    };
  }

  // HTML Track (default)
  return {
    id: 'box-model',
    eventLoopScenarioIdx: 0,
    httpMethod: 'GET',
    httpPath: '/api/courses',
    boxSizing: 'border-box',
    reason: {
      en: `Synced to HTML5 · Ch ${chapter.number}: visualize how every HTML element renders as a content, padding, border, and margin box.`,
      ar: `متزامن مع HTML5 · شابتر ${chapter.number}: تصوّر كيف يُرسم كل عنصر HTML كصندوق محتوى وحشوة وإطار وهامش.`,
    },
  };
}

export function getPracticeLabContext(
  activeLessonId: string,
  completedLessons: string[],
  focusOptions?: PracticeLabFocusOptions | string
): PracticeLabContext {
  const opts: PracticeLabFocusOptions =
    typeof focusOptions === 'string' ? { focusChapterId: focusOptions } : focusOptions ?? {};

  const activeIdxRaw = lessons.findIndex((l) => l.id === activeLessonId);
  const activeIdx = activeIdxRaw >= 0 ? activeIdxRaw : 0;

  const firstIncompleteIdx = lessons.findIndex((l) => !completedLessons.includes(l.id));
  const frontierIdx = firstIncompleteIdx >= 0 ? firstIncompleteIdx : lessons.length - 1;

  const maxReachedLessonIndex = Math.max(activeIdx, frontierIdx);
  const activeLesson = lessons[activeIdx];
  const activeChapter = getChapterById(activeLesson.chapterId);
  const activeLanguage = getLanguageById(activeLesson.languageId);

  const reachedLesson = lessons[maxReachedLessonIndex];
  const reachedChapter = getChapterById(reachedLesson.chapterId);
  const reachedLanguage = getLanguageById(reachedLesson.languageId);

  const frontierLesson = lessons[frontierIdx];
  const frontierChapter = getChapterById(frontierLesson.chapterId);
  const frontierLanguage = getLanguageById(frontierLesson.languageId);

  const maxReachedChapterIndex = chapterIndexMap.get(reachedLesson.chapterId) ?? 0;
  const unlockedChapters = chapters.slice(0, maxReachedChapterIndex + 1);

  // Resolve focused chapter & lesson
  let focusChapter = reachedChapter;
  let focusLesson = reachedLesson;

  if (opts.preferActiveLesson) {
    focusChapter = activeChapter;
    focusLesson = activeLesson;
  } else if (opts.focusChapterId) {
    const requestedIdx = chapterIndexMap.get(opts.focusChapterId) ?? -1;
    if (requestedIdx >= 0 && requestedIdx <= maxReachedChapterIndex) {
      focusChapter = chapters[requestedIdx];
      const lessonsInCh = lessons.filter((l) => l.chapterId === focusChapter.id);
      if (focusChapter.id === reachedChapter.id) {
        focusLesson = reachedLesson;
      } else if (focusChapter.id === activeChapter.id) {
        focusLesson = activeLesson;
      } else {
        const firstUndone = lessonsInCh.find((l) => !completedLessons.includes(l.id));
        focusLesson = firstUndone ?? lessonsInCh[lessonsInCh.length - 1] ?? reachedLesson;
      }
    }
  }

  const focusLanguage = getLanguageById(focusChapter.languageId);
  const chapterLessons = lessons.filter((l) => l.chapterId === focusChapter.id);
  const chapterCompletedCount = chapterLessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;

  const recommendedTemplateId: 'card' | 'layout' | 'counter' | 'api' =
    focusLanguage.id === 'backend' ||
    focusChapter.id === 'js-ch-04' ||
    focusChapter.id === 'react-ch-05'
      ? 'api'
      : focusLanguage.id === 'javascript' || focusLanguage.id === 'react'
        ? 'counter'
        : focusLanguage.id === 'css'
          ? 'layout'
          : 'card';

  return {
    currentLesson: focusLesson,
    currentChapter: focusChapter,
    currentLanguage: focusLanguage,
    activeLesson,
    activeChapter,
    activeLanguage,
    reachedLesson,
    reachedChapter,
    reachedLanguage,
    frontierLesson,
    frontierChapter,
    frontierLanguage,
    unlockedChapters,
    chapterLessons,
    chapterCompletedCount,
    chapterTotalCount: chapterLessons.length,
    maxReachedLessonIndex,
    maxReachedChapterIndex,
    completedCount: completedLessons.length,
    totalLessons: lessons.length,
    progressPercent: Math.round((completedLessons.length / Math.max(1, lessons.length)) * 100),
    isViewingReachedFrontier: focusLesson.id === reachedLesson.id,
    recommendedLessonStarter: buildStarterFromLesson(focusLesson),
    recommendedVisualizer: buildVisualizerRecommendation(
      focusLesson,
      focusChapter,
      focusLanguage
    ),
    recommendedTemplateId,
  };
}

export function classifyChallengeFit(
  challenge: SandboxChallengeSpec,
  ctx: PracticeLabContext
): EnrichedChallenge {
  const unlockIdx = chapterIndexMap.get(challenge.unlockChapterId) ?? 0;
  const unlockChapter = getChapterById(challenge.unlockChapterId);
  const unlockLanguage = getLanguageById(unlockChapter.languageId);

  const matchesExactLesson =
    Boolean(challenge.targetLessonIds?.includes(ctx.currentLesson.id)) ||
    challenge.relatedLessonId === ctx.currentLesson.id;

  const matchesFocusedChapter = challenge.targetChapterIds.includes(ctx.currentChapter.id);

  let tier: CurriculumFitTier = 'ahead';
  if (matchesExactLesson && unlockIdx <= ctx.maxReachedChapterIndex) {
    tier = 'exact-lesson';
  } else if (matchesFocusedChapter && unlockIdx <= ctx.maxReachedChapterIndex) {
    tier = 'current-chapter';
  } else if (unlockIdx <= ctx.maxReachedChapterIndex) {
    tier = 'ready';
  }

  return {
    challenge,
    tier,
    unlockChapter,
    unlockLanguage,
  };
}

export function organizeChallengesForContext(
  list: SandboxChallengeSpec[],
  ctx: PracticeLabContext,
  scopeMode: LabScopeMode,
  completedIds: string[],
  preferredIds: string[] = []
): {
  visible: EnrichedChallenge[];
  allEnriched: EnrichedChallenge[];
  hiddenAheadCount: number;
  usedChapterFallback: boolean;
  recommendedId: string;
} {
  const tierWeight: Record<CurriculumFitTier, number> = {
    'exact-lesson': 0,
    'current-chapter': 1,
    ready: 2,
    ahead: 3,
  };

  const allEnriched = list
    .map((ch) => classifyChallengeFit(ch, ctx))
    .sort((a, b) => {
      const tw = tierWeight[a.tier] - tierWeight[b.tier];
      if (tw !== 0) return tw;

      const aSameTrack = a.challenge.targetLanguageId === ctx.currentLanguage.id ? 0 : 1;
      const bSameTrack = b.challenge.targetLanguageId === ctx.currentLanguage.id ? 0 : 1;
      if (aSameTrack !== bSameTrack) return aSameTrack - bSameTrack;

      const aPref = preferredIds.includes(a.challenge.id) ? 0 : 1;
      const bPref = preferredIds.includes(b.challenge.id) ? 0 : 1;
      if (aPref !== bPref) return aPref - bPref;

      const aDone = completedIds.includes(a.challenge.id) ? 1 : 0;
      const bDone = completedIds.includes(b.challenge.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;

      return (
        (chapterIndexMap.get(a.challenge.unlockChapterId) ?? 0) -
        (chapterIndexMap.get(b.challenge.unlockChapterId) ?? 0)
      );
    });

  const unlocked = allEnriched.filter((item) => item.tier !== 'ahead');
  const chapterMatches = allEnriched.filter(
    (item) => item.tier === 'exact-lesson' || item.tier === 'current-chapter'
  );

  let visible: EnrichedChallenge[] = allEnriched;
  let usedChapterFallback = false;

  if (scopeMode === 'chapter') {
    if (chapterMatches.length > 0) {
      visible = chapterMatches;
    } else {
      usedChapterFallback = true;
      const trackUnlocked = unlocked.filter(
        (item) => item.challenge.targetLanguageId === ctx.currentLanguage.id
      );
      visible = trackUnlocked.length > 0 ? trackUnlocked : unlocked.length > 0 ? unlocked : allEnriched;
    }
  } else if (scopeMode === 'synced') {
    visible = unlocked.length > 0 ? unlocked : allEnriched;
  }

  const hiddenAheadCount = Math.max(0, allEnriched.length - visible.length);

  const firstUnsolved = visible.find((item) => !completedIds.includes(item.challenge.id));
  const recommendedId = (firstUnsolved ?? visible[0] ?? allEnriched[0]).challenge.id;

  return {
    visible,
    allEnriched,
    hiddenAheadCount,
    usedChapterFallback,
    recommendedId,
  };
}

export function classifyFlashcardFit(
  card: FlashcardSpec,
  ctx: PracticeLabContext
): CurriculumFitTier {
  const chIdx = chapterIndexMap.get(card.chapterId) ?? 0;
  if (chIdx > ctx.maxReachedChapterIndex) {
    return 'ahead';
  }
  if (card.lessonIds?.includes(ctx.currentLesson.id)) {
    return 'exact-lesson';
  }
  if (card.chapterId === ctx.currentChapter.id) {
    return 'current-chapter';
  }
  return 'ready';
}

export function organizeFlashcardsForContext(
  cards: FlashcardSpec[],
  ctx: PracticeLabContext,
  scopeMode: LabScopeMode
): {
  cards: FlashcardSpec[];
  hiddenAheadCount: number;
  usedChapterFallback: boolean;
  fitMap: Record<string, CurriculumFitTier>;
} {
  const fitMap: Record<string, CurriculumFitTier> = {};
  const tierWeight: Record<CurriculumFitTier, number> = {
    'exact-lesson': 0,
    'current-chapter': 1,
    ready: 2,
    ahead: 3,
  };

  for (const c of cards) {
    fitMap[c.id] = classifyFlashcardFit(c, ctx);
  }

  const sorted = [...cards].sort((a, b) => {
    const tw = tierWeight[fitMap[a.id]] - tierWeight[fitMap[b.id]];
    if (tw !== 0) return tw;

    const aSameTrack = a.languageId === ctx.currentLanguage.id ? 0 : 1;
    const bSameTrack = b.languageId === ctx.currentLanguage.id ? 0 : 1;
    if (aSameTrack !== bSameTrack) return aSameTrack - bSameTrack;

    return (
      (chapterIndexMap.get(a.chapterId) ?? 0) -
      (chapterIndexMap.get(b.chapterId) ?? 0)
    );
  });

  if (scopeMode === 'all') {
    return { cards: sorted, hiddenAheadCount: 0, usedChapterFallback: false, fitMap };
  }

  const reached = sorted.filter((c) => fitMap[c.id] !== 'ahead');

  if (scopeMode === 'chapter') {
    const chapterCards = sorted.filter(
      (c) => fitMap[c.id] === 'exact-lesson' || fitMap[c.id] === 'current-chapter'
    );
    if (chapterCards.length > 0) {
      return {
        cards: chapterCards,
        hiddenAheadCount: sorted.length - chapterCards.length,
        usedChapterFallback: false,
        fitMap,
      };
    }
    const trackReached = reached.filter((c) => c.languageId === ctx.currentLanguage.id);
    const fallback = trackReached.length > 0 ? trackReached : reached.length > 0 ? reached : sorted;
    return {
      cards: fallback,
      hiddenAheadCount: sorted.length - fallback.length,
      usedChapterFallback: true,
      fitMap,
    };
  }

  const active = reached.length > 0 ? reached : sorted;
  return {
    cards: active,
    hiddenAheadCount: sorted.length - active.length,
    usedChapterFallback: false,
    fitMap,
  };
}

