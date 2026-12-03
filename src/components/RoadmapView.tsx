import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Layers,
  Lock,
  PlayCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { chapters, languages, lessons } from '../data/curriculum';
import { getGraduationProjectForLanguage } from '../data/graduationProjects';
import { getLearningPathById, learningPaths } from '../data/learningPaths';
import { getTrackVideoForLanguage } from '../data/trackVideos';
import { AnimatedNumber, EASE_SETTLE, SPRING_SNAPPY } from './MotionPrimitives';

export function RoadmapView() {
  const {
    t,
    lang,
    selectedLanguageId,
    setSelectedLanguageId,
    openLanguage,
    isLanguageUnlocked,
    completedLessons,
    quizScores,
    openLesson,
    isLessonUnlocked,
    isTrackVideoUnlocked,
    isTrackVideoWatched,
    isProjectUnlocked,
    isProjectCompleted,
    openGraduationProject,
    isTrackExamUnlocked,
    isTrackExamPassed,
    trackExamScores,
    openTrackMastery,
    selectedGoalPath,
    setSelectedGoalPath,
    openLabTab,
  } = useApp();

  const activeGoalPath = getLearningPathById(selectedGoalPath);

  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const activeLanguage = languages.find((item) => item.id === selectedLanguageId) ?? null;
  const langChapters = activeLanguage
    ? chapters.filter((ch) => ch.languageId === activeLanguage.id)
    : [];
  const langLessons = activeLanguage
    ? lessons.filter((l) => l.languageId === activeLanguage.id)
    : [];

  // Determine the lesson & chapter the student is currently on
  const currentLesson =
    langLessons.find((l) => !completedLessons.includes(l.id)) ??
    langLessons[langLessons.length - 1] ??
    null;
  const currentChapter = currentLesson
    ? langChapters.find((ch) => ch.id === currentLesson.chapterId) ?? null
    : null;

  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(
    currentChapter?.id ?? null
  );

  // Auto-expand the active chapter when entering a language
  useEffect(() => {
    if (currentChapter) {
      setExpandedChapterId(currentChapter.id);
    } else if (langChapters.length > 0) {
      setExpandedChapterId(langChapters[0].id);
    }
  }, [selectedLanguageId, currentChapter?.id]);

  // ==============================================================
  // STAGE 1: LANGUAGE NAMES ROADMAP ONLY
  // ==============================================================
  if (!activeLanguage) {
    const totalLessons = lessons.length;
    const completedCount = completedLessons.length;
    const overallPercent = Math.round((completedCount / totalLessons) * 100);

    return (
      <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7E7E7] pb-8 md:flex-row md:items-end dark:border-[#262626]">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-white">
              {t.roadmap.title}
            </h1>
            <p className="mt-2 text-sm text-[#777777] sm:text-base dark:text-[#A3A3A3]">
              {t.roadmap.languagesSubtitle}
            </p>
          </div>

          <div className="w-full md:w-64">
            <div className="flex items-center justify-between text-xs text-[#777777] dark:text-[#A3A3A3]">
              <span>{t.roadmap.progressLabel}</span>
              <span className="font-mono tabular-nums text-[#111111] dark:text-white">
                <AnimatedNumber value={overallPercent} suffix="%" />
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#F5F5F5] dark:bg-[#262626]">
              <motion.div
                className="h-full bg-[#111111] dark:bg-white"
                initial={{ width: '0%' }}
                animate={{ width: `${overallPercent}%` }}
                transition={SPRING_SNAPPY}
              />
            </div>
          </div>
        </div>

        {/* Goal-Based Learning Paths Selector */}
        <section className="mt-8 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 sm:p-6 dark:border-[#262626] dark:bg-[#191919]">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#111111] dark:text-white" aria-hidden="true" />
                <h2 className="text-base font-bold text-[#111111] dark:text-white">
                  {t.paths.sectionTitle}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#777777] dark:text-[#A3A3A3]">
                {t.paths.sectionSubtitle}
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#777777] dark:text-[#A3A3A3]">
              {t.paths.activePathLabel}: {activeGoalPath.code}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {learningPaths.map((path) => {
              const active = path.id === selectedGoalPath;
              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => setSelectedGoalPath(path.id)}
                  className={`flex flex-col justify-between rounded border p-3.5 text-start transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-white dark:hover:border-white'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-[10px] ${
                        active ? 'text-[#CCCCCC] dark:text-[#555555]' : 'text-[#777777]'
                      }`}
                    >
                      {path.code}
                    </p>
                    <p className="mt-1 text-xs font-semibold">{path.title[lang]}</p>
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] leading-relaxed ${
                      active
                        ? 'text-[#D4D4D4] dark:text-[#555555]'
                        : 'text-[#777777] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {path.summary[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#E7E7E7] pt-4 sm:flex-row sm:items-center dark:border-[#262626]">
            <p className="text-xs text-[#333333] dark:text-[#D4D4D4]">
              <strong className="text-[#111111] dark:text-white">{activeGoalPath.title[lang]}:</strong>{' '}
              {activeGoalPath.outcome[lang]}
            </p>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {activeGoalPath.recommendedBugHunts[0] && (
                <button
                  type="button"
                  onClick={() => openLabTab('bughunt', activeGoalPath.recommendedBugHunts[0])}
                  className="rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                >
                  {t.paths.openBugHuntBtn}
                </button>
              )}
              {activeGoalPath.recommendedMiniProjects[0] && (
                <button
                  type="button"
                  onClick={() => openLabTab('projects', activeGoalPath.recommendedMiniProjects[0])}
                  className="rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                >
                  {t.paths.openProjectBtn}
                </button>
              )}
              {activeGoalPath.recommendedVisualizers[0] && (
                <button
                  type="button"
                  onClick={() =>
                    openLabTab('visualizers', activeGoalPath.recommendedVisualizers[0])
                  }
                  className="rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                >
                  {t.paths.openVisualizerBtn}
                </button>
              )}
              <button
                type="button"
                onClick={() => openLabTab('flashcards')}
                className="rounded bg-[#111111] px-2.5 py-1 text-[11px] font-medium text-white dark:bg-white dark:text-[#111111]"
              >
                {t.paths.openFlashcardsBtn}
              </button>
            </div>
          </div>
        </section>

        <div className="mt-8 divide-y divide-[#E7E7E7] rounded border border-[#E7E7E7] bg-white dark:divide-[#262626] dark:border-[#262626] dark:bg-[#191919]">
          {languages.map((item, idx) => {
            const unlocked = isLanguageUnlocked(item.id);
            const itemLessons = lessons.filter((l) => l.languageId === item.id);
            const itemDone = itemLessons.filter((l) => completedLessons.includes(l.id)).length;
            const videoUnlocked = isTrackVideoUnlocked(item.id);
            const videoDone = isTrackVideoWatched(item.id);
            const gradDone = isProjectCompleted(item.id);
            const gradUnlocked = isProjectUnlocked(item.id);
            const examDone = isTrackExamPassed(item.id);
            const examBest = trackExamScores[item.id];
            const isComplete =
              itemLessons.length > 0 &&
              itemDone === itemLessons.length &&
              videoDone &&
              gradDone &&
              examDone;
            const matchesGoal =
              selectedGoalPath !== 'all' && activeGoalPath.targetLanguages.includes(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: idx * 0.04, duration: 0.26, ease: EASE_SETTLE }}
                className="flex flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center"
              >
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => openLanguage(item.id)}
                  className={`flex flex-1 items-center gap-5 text-start transition-opacity ${
                    unlocked ? 'group cursor-pointer' : 'cursor-not-allowed opacity-55'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded border font-mono text-xs tabular-nums ${
                      isComplete
                        ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                        : 'border-[#E7E7E7] text-[#111111] dark:border-[#333333] dark:text-white'
                    }`}
                  >
                    {isComplete ? (
                      <Check className="h-4 w-4" />
                    ) : !unlocked ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      item.number
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-[#111111] group-hover:underline dark:text-white">
                      {item.title[lang]}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                      <span className="font-mono tabular-nums">
                        {itemDone}/{itemLessons.length} {t.roadmap.lessonsCount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.roadmap.videoOpenBtn}:{' '}
                        <span
                          className={
                            videoDone || videoUnlocked
                              ? 'font-medium text-[#111111] dark:text-white'
                              : undefined
                          }
                        >
                          {videoDone
                            ? t.roadmap.videoCompletedLabel
                            : videoUnlocked
                              ? t.roadmap.videoReadyLabel
                              : t.roadmap.statusLocked}
                        </span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.roadmap.graduationProjectLabel}:{' '}
                        <span className={gradDone ? 'font-medium text-[#111111] dark:text-white' : undefined}>
                          {gradDone
                            ? t.roadmap.graduationCompletedLabel
                            : gradUnlocked
                              ? t.roadmap.graduationReadyLabel
                              : t.roadmap.statusLocked}
                        </span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.roadmap.examGateLabel}:{' '}
                        <span className={examDone ? 'font-medium text-[#111111] dark:text-white' : undefined}>
                          {examDone
                            ? `${t.roadmap.examCompletedLabel}${examBest !== undefined ? ` (${examBest}%)` : ''}`
                            : t.roadmap.statusLocked}
                        </span>
                      </span>
                      {matchesGoal && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[11px] font-semibold text-[#111111] dark:text-white">
                            {t.paths.matchesPathBadge}
                          </span>
                        </>
                      )}
                    </div>
                    {!unlocked && (
                      <p className="mt-1 text-xs text-[#777777] dark:text-[#A3A3A3]">
                        {t.roadmap.unlockLanguageHint}
                      </p>
                    )}
                  </div>
                </button>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 text-xs font-medium">
                  {videoUnlocked && (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => openTrackMastery(item.id, 'video')}
                      className="inline-flex h-9 items-center gap-1.5 rounded border border-[#111111] bg-white px-3.5 text-xs font-medium text-[#111111] whitespace-nowrap transition-colors hover:bg-[#F5F5F5] dark:border-white dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]"
                    >
                      <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {videoDone ? t.roadmap.videoReviewBtn : t.roadmap.videoOpenBtn}
                      </span>
                    </motion.button>
                  )}

                  {unlocked ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => openLanguage(item.id)}
                      className="inline-flex h-9 items-center gap-2 rounded bg-[#111111] px-4 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                    >
                      <span>{t.roadmap.openLanguage}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.button>
                  ) : (
                    <span className="inline-flex h-9 items-center gap-1.5 rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3.5 text-xs text-[#777777] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#A3A3A3]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>{t.roadmap.lockedBtn}</span>
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==============================================================
  // STAGE 2: SELECTED LANGUAGE CHAPTERS + CONTINUE WHERE YOU STOPPED
  // ==============================================================
  const langProject = getGraduationProjectForLanguage(activeLanguage.id);
  const langVideo = getTrackVideoForLanguage(activeLanguage.id);
  const langVideoUnlocked = isTrackVideoUnlocked(activeLanguage.id);
  const langVideoWatched = isTrackVideoWatched(activeLanguage.id);
  const langProjectDone = isProjectCompleted(activeLanguage.id);
  const langProjectUnlocked = isProjectUnlocked(activeLanguage.id);
  const langExamUnlocked = isTrackExamUnlocked(activeLanguage.id);
  const langExamPassed = isTrackExamPassed(activeLanguage.id);
  const langExamBest = trackExamScores[activeLanguage.id];
  const langDoneCount = langLessons.filter((l) => completedLessons.includes(l.id)).length;
  const allLangLessonsDone = langLessons.length > 0 && langDoneCount === langLessons.length;
  const totalSteps = langLessons.length + 1 + (langProject ? 1 : 0) + 1;
  const doneSteps =
    langDoneCount +
    (langVideoWatched ? 1 : 0) +
    (langProjectDone ? 1 : 0) +
    (langExamPassed ? 1 : 0);
  const langPercent = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Back to Languages */}
      <div className="border-b border-[#E7E7E7] pb-5 dark:border-[#262626]">
        <button
          type="button"
          onClick={() => setSelectedLanguageId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white"
        >
          <BackArrow className="h-4 w-4" aria-hidden="true" />
          <span>{t.roadmap.backToLanguages}</span>
        </button>

        <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-white">
              {activeLanguage.title[lang]}
            </h1>
            <p className="mt-2 text-sm text-[#777777] sm:text-base dark:text-[#A3A3A3]">
              {activeLanguage.description[lang]}
            </p>
          </div>

          <div className="w-full md:w-64">
            <div className="flex items-center justify-between text-xs text-[#777777] dark:text-[#A3A3A3]">
              <span>{t.roadmap.progressLabel}</span>
              <span className="font-mono tabular-nums text-[#111111] dark:text-white">
                {doneSteps} / {totalSteps} (<AnimatedNumber value={langPercent} suffix="%" />)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#F5F5F5] dark:bg-[#262626]">
              <motion.div
                className="h-full bg-[#111111] dark:bg-white"
                initial={{ width: '0%' }}
                animate={{ width: `${langPercent}%` }}
                transition={SPRING_SNAPPY}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Resume Current Chapter / End-of-Track Finale Banner */}
      {allLangLessonsDone && langVideo && langVideoUnlocked && !langVideoWatched ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_SETTLE }}
          className="mt-8 flex flex-col justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-6 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]"
        >
          <div>
            <p className="text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
              {t.roadmap.videoGateLabel} · {t.roadmap.videoReadyLabel}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#111111] dark:text-white">
              {langVideo.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-[#777777] dark:text-[#A3A3A3]">
              {langVideo.subtitle[lang]}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => openTrackMastery(activeLanguage.id, 'video')}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.roadmap.videoOpenBtn}</span>
            <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </motion.div>
      ) : allLangLessonsDone && langProject && !langProjectDone && langProjectUnlocked ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_SETTLE }}
          className="mt-8 flex flex-col justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-6 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]"
        >
          <div>
            <p className="text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
              {t.roadmap.graduationProjectLabel} · {t.roadmap.graduationReadyLabel}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#111111] dark:text-white">
              {langProject.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-[#777777] dark:text-[#A3A3A3]">
              {t.roadmap.graduationCoversLabel} ({langChapters.length} {t.roadmap.chaptersCount})
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => openGraduationProject(activeLanguage.id)}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <span>{t.roadmap.graduationOpenBtn}</span>
            <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </motion.div>
      ) : allLangLessonsDone && langExamUnlocked && !langExamPassed ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_SETTLE }}
          className="mt-8 flex flex-col justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-6 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]"
        >
          <div>
            <p className="text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
              {t.roadmap.examGateLabel} · {t.roadmap.examReadyLabel}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#111111] dark:text-white">
              {t.trackMastery.examTitle} — {activeLanguage.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-[#777777] dark:text-[#A3A3A3]">
              {t.trackMastery.passRequirementLabel}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => openTrackMastery(activeLanguage.id, 'exam')}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t.roadmap.examOpenBtn}</span>
            <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </motion.div>
      ) : (
        currentChapter &&
        currentLesson && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: EASE_SETTLE }}
            className="mt-8 flex flex-col justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-6 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]"
          >
            <div>
              <p className="text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
                {t.roadmap.resumeTitle} · {t.roadmap.chapterLabel} {currentChapter.number}
                {currentLesson.isReview ? ` · ${t.roadmap.reviewCheckpoint}` : ''}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-[#111111] dark:text-white">
                {currentChapter.title[lang]} — {currentLesson.title[lang]}
              </h2>
              {currentLesson.tags && currentLesson.tags.length > 0 && (
                <p className="code-ltr mt-1.5 font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
                  {currentLesson.tags.slice(0, 4).join('  ')}
                  {currentLesson.tags.length > 4 ? ' ...' : ''}
                </p>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => openLesson(currentLesson.id)}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
            >
              <span>{t.roadmap.resumeAction}</span>
              <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </motion.div>
        )
      )}

      {/* Chapters List */}
      <div className="mt-8 space-y-4">
        {langChapters.map((chapter, chIdx) => {
          const chLessons = langLessons.filter((l) => l.chapterId === chapter.id);
          const chDone = chLessons.filter((l) => completedLessons.includes(l.id)).length;
          const isChComplete = chLessons.length > 0 && chDone === chLessons.length;
          const isChUnlocked = chLessons.some((l) => isLessonUnlocked(l.id));
          const isExpanded = expandedChapterId === chapter.id;

          return (
            <motion.section
              key={chapter.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: Math.min((chIdx % 4) * 0.04, 0.16), duration: 0.28, ease: EASE_SETTLE }}
              className={`overflow-hidden rounded border border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919] ${
                !isChUnlocked ? 'opacity-65' : ''
              }`}
            >
              {/* Chapter Accordion Header */}
              <button
                type="button"
                onClick={() => setExpandedChapterId(isExpanded ? null : chapter.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-[#F5F5F5] dark:hover:bg-[#222222]"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border font-mono text-xs tabular-nums ${
                      isChComplete
                        ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                        : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {isChComplete ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : !isChUnlocked ? (
                      <Lock className="h-3 w-3" />
                    ) : (
                      chapter.number
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#111111] dark:text-white">
                      {t.roadmap.chapterLabel} {chapter.number}: {chapter.title[lang]}
                      {selectedGoalPath !== 'all' &&
                        activeGoalPath.chapterIds.includes(chapter.id) && (
                          <span className="ms-2 font-mono text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                            · {t.paths.matchesPathBadge}
                          </span>
                        )}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#777777] dark:text-[#A3A3A3]">
                      {chapter.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 text-xs text-[#777777] dark:text-[#A3A3A3]">
                  <span className="font-mono tabular-nums">
                    {chDone}/{chLessons.length}
                  </span>
                  <motion.span
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                </div>
              </button>

              {/* Chapter Lessons Accordion */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: EASE_SETTLE }}
                    className="overflow-hidden border-t border-[#E7E7E7] dark:border-[#262626]"
                  >
                    <div className="divide-y divide-[#E7E7E7] dark:divide-[#262626]">
                      {chLessons.map((lesson, idx) => {
                        const isDone = completedLessons.includes(lesson.id);
                        const unlocked = isLessonUnlocked(lesson.id);
                        const isCurrent = currentLesson?.id === lesson.id && unlocked;
                        const score = quizScores[lesson.id];

                        return (
                          <motion.div
                            key={lesson.id}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03, duration: 0.18, ease: EASE_SETTLE }}
                            className={`flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center ${
                              lesson.isReview ? 'bg-[#FAFAFA] dark:bg-[#161616]' : ''
                            } ${!unlocked ? 'opacity-55' : ''}`}
                          >
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-[11px] tabular-nums ${
                                  isDone
                                    ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                                    : lesson.isReview
                                      ? 'border-[#111111] text-[#111111] dark:border-[#666666] dark:text-white'
                                      : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                                }`}
                              >
                                {isDone ? (
                                  <Check className="h-3 w-3" />
                                ) : !unlocked ? (
                                  <Lock className="h-3 w-3" />
                                ) : lesson.isReview ? (
                                  <Layers className="h-3 w-3" aria-hidden="true" />
                                ) : (
                                  `0${idx + 1}`.slice(-2)
                                )}
                              </div>

                              <div>
                                <h4 className="text-sm font-semibold text-[#111111] dark:text-white">
                                  {lesson.title[lang]}
                                </h4>
                                {lesson.tags && lesson.tags.length > 0 && (
                                  <p className="code-ltr mt-1 font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
                                    {lesson.tags.slice(0, 6).join('  ')}
                                    {lesson.tags.length > 6 ? `  (+${lesson.tags.length - 6})` : ''}
                                  </p>
                                )}
                                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                                  {lesson.isReview && (
                                    <>
                                      <span className="font-medium text-[#111111] dark:text-white">
                                        {t.roadmap.reviewCheckpoint}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  <span className="tabular-nums">
                                    {lesson.durationMinutes} {t.roadmap.minutes}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-medium text-[#111111] dark:text-white">
                                    {isDone
                                      ? t.roadmap.statusCompleted
                                      : !unlocked
                                        ? t.roadmap.statusLocked
                                        : isCurrent
                                          ? t.roadmap.statusInProgress
                                          : t.roadmap.statusNotStarted}
                                  </span>
                                  {score !== undefined && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-mono tabular-nums">
                                        {t.roadmap.quizScore}: {score}%
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            {unlocked ? (
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.96 }}
                                onClick={() => openLesson(lesson.id)}
                                className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-4 text-xs font-medium transition-colors ${
                                  isCurrent
                                    ? 'bg-[#111111] text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                                    : 'border border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]'
                                }`}
                              >
                                <span>{isDone ? t.roadmap.reviewLesson : t.roadmap.openLesson}</span>
                                <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                              </motion.button>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="inline-flex h-9 shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E7E7] bg-[#F5F5F5] px-4 text-xs font-medium text-[#777777] dark:border-[#2A2A2A] dark:bg-[#141414]"
                              >
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                <span>{t.roadmap.lockedBtn}</span>
                              </button>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          );
        })}
      </div>

      {/* End-of-Track Mastery Finale (01 Video -> 02 Project -> 03 30-Q Exam) */}
      <motion.section
        aria-label={t.roadmap.finalePipelineLabel}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.28, ease: EASE_SETTLE }}
        className="mt-8 space-y-4 border-t border-[#E7E7E7] pt-8 dark:border-[#262626]"
      >
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <h2 className="text-lg font-bold tracking-tight text-[#111111] dark:text-white">
            {t.roadmap.finalePipelineLabel} · {activeLanguage.title[lang]}
          </h2>
          <p className="font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
            01 {t.roadmap.videoOpenBtn} · 02 {t.roadmap.graduationProjectLabel} · 03 {t.roadmap.examGateLabel}
          </p>
        </div>

        {/* Step 01: Full-Track + VS Code Master Video Gate */}
        <div
          className={`rounded border p-6 transition-colors ${
            langVideoUnlocked
              ? 'border-[#111111] bg-white dark:border-white dark:bg-[#191919]'
              : 'border-[#E7E7E7] bg-[#FAFAFA] opacity-65 dark:border-[#262626] dark:bg-[#141414]'
          }`}
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border ${
                  langVideoWatched
                    ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                    : langVideoUnlocked
                      ? 'border-[#111111] text-[#111111] dark:border-white dark:text-white'
                      : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                }`}
              >
                {langVideoWatched ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : !langVideoUnlocked ? (
                  <Lock className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                )}
              </div>

              <div>
                <p className="font-mono text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
                  01 · {t.roadmap.videoGateLabel}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-[#111111] dark:text-white">
                  {langVideo?.title[lang] ?? t.roadmap.videoGateLabel}
                </h3>
                <p className="mt-1.5 text-sm text-[#777777] dark:text-[#A3A3A3]">
                  {langVideo?.subtitle[lang] ?? ''}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                  <span>{t.trackMastery.durationAtLeast3h}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trackMastery.inSiteOnlyBadge}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trackMastery.antiSkipBadge}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#111111] dark:text-white">
                    {langVideoWatched
                      ? t.roadmap.videoCompletedLabel
                      : langVideoUnlocked
                        ? t.roadmap.videoReadyLabel
                        : t.roadmap.statusLocked}
                  </span>
                </div>
                {!langVideoUnlocked && (
                  <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                    {t.roadmap.videoUnlockHint}
                  </p>
                )}
              </div>
            </div>

            {langVideoUnlocked ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => openTrackMastery(activeLanguage.id, 'video')}
                className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded px-5 text-xs font-medium transition-colors ${
                  langVideoWatched
                    ? 'border border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]'
                    : 'bg-[#111111] text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                }`}
              >
                <span>
                  {langVideoWatched ? t.roadmap.videoReviewBtn : t.roadmap.videoOpenBtn}
                </span>
                <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex h-10 shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E7E7] bg-[#F5F5F5] px-4 text-xs font-medium text-[#777777] dark:border-[#2A2A2A] dark:bg-[#111111]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.roadmap.lockedBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Step 02: Graduation Project */}
        {langProject && (
          <div
            className={`rounded border p-6 transition-colors ${
              langProjectUnlocked
                ? 'border-[#111111] bg-white dark:border-white dark:bg-[#191919]'
                : 'border-[#E7E7E7] bg-[#FAFAFA] opacity-65 dark:border-[#262626] dark:bg-[#141414]'
            }`}
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border ${
                    langProjectDone
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : langProjectUnlocked
                        ? 'border-[#111111] text-[#111111] dark:border-white dark:text-white'
                        : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                  }`}
                >
                  {langProjectDone ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : !langProjectUnlocked ? (
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Award className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>

                <div>
                  <p className="font-mono text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
                    02 · {t.roadmap.graduationProjectLabel} · {activeLanguage.title[lang]}
                  </p>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-[#111111] dark:text-white">
                    {langProject.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#777777] dark:text-[#A3A3A3]">
                    {langProject.subtitle[lang]}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                    <span>{t.roadmap.graduationCoversLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {langChapters.length} {t.roadmap.chaptersCount}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {langProject.estimatedMinutes} {t.roadmap.minutes}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#111111] dark:text-white">
                      {langProjectDone
                        ? t.roadmap.graduationCompletedLabel
                        : langProjectUnlocked
                          ? t.roadmap.graduationReadyLabel
                          : t.roadmap.statusLocked}
                    </span>
                  </div>

                  {!langProjectUnlocked && (
                    <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                      {t.roadmap.graduationUnlockHint}
                    </p>
                  )}
                </div>
              </div>

              {langProjectUnlocked ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => openGraduationProject(activeLanguage.id)}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded px-5 text-xs font-medium transition-colors ${
                    langProjectDone
                      ? 'border border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]'
                      : 'bg-[#111111] text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                  }`}
                >
                  <span>
                    {langProjectDone ? t.roadmap.graduationReviewBtn : t.roadmap.graduationOpenBtn}
                  </span>
                  <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex h-10 shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E7E7] bg-[#F5F5F5] px-4 text-xs font-medium text-[#777777] dark:border-[#2A2A2A] dark:bg-[#111111]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.roadmap.lockedBtn}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Step 03: 30-Question Deep Mastery Exam */}
        <div
          className={`rounded border p-6 transition-colors ${
            langExamUnlocked
              ? 'border-[#111111] bg-white dark:border-white dark:bg-[#191919]'
              : 'border-[#E7E7E7] bg-[#FAFAFA] opacity-65 dark:border-[#262626] dark:bg-[#141414]'
          }`}
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border ${
                  langExamPassed
                    ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                    : langExamUnlocked
                      ? 'border-[#111111] text-[#111111] dark:border-white dark:text-white'
                      : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                }`}
              >
                {langExamPassed ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : !langExamUnlocked ? (
                  <Lock className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                )}
              </div>

              <div>
                <p className="font-mono text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
                  03 · {t.roadmap.examGateLabel} · {activeLanguage.title[lang]}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-[#111111] dark:text-white">
                  {t.trackMastery.examTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#777777] dark:text-[#A3A3A3]">
                  {t.trackMastery.examSubtitle}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                  <span>{t.trackMastery.passRequirementLabel}</span>
                  {langExamBest !== undefined && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-[#111111] dark:text-white">
                        {t.roadmap.quizScore}: {langExamBest}%
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#111111] dark:text-white">
                    {langExamPassed
                      ? t.roadmap.examCompletedLabel
                      : langExamUnlocked
                        ? t.roadmap.examReadyLabel
                        : t.roadmap.statusLocked}
                  </span>
                </div>

                {!langExamUnlocked && (
                  <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                    {t.roadmap.examUnlockHint}
                  </p>
                )}
              </div>
            </div>

            {langExamUnlocked ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => openTrackMastery(activeLanguage.id, 'exam')}
                className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded px-5 text-xs font-medium transition-colors ${
                  langExamPassed
                    ? 'border border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]'
                    : 'bg-[#111111] text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                }`}
              >
                <span>{langExamPassed ? t.roadmap.examReviewBtn : t.roadmap.examOpenBtn}</span>
                <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex h-10 shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E7E7] bg-[#F5F5F5] px-4 text-xs font-medium text-[#777777] dark:border-[#2A2A2A] dark:bg-[#111111]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.roadmap.lockedBtn}</span>
              </button>
            )}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
