import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ClipboardCheck,
  Lock,
  PlayCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { languages } from '../data/curriculum';
import { getTrackExamQuestions, TRACK_EXAM_PASS_PERCENT } from '../data/trackExams';
import { getTrackVideoForLanguage } from '../data/trackVideos';
import { TrackVideoPlayer } from './TrackVideoPlayer';
import {
  AnimatedNumber,
  EASE_SETTLE,
  MilestoneCelebration,
  SPRING_SNAPPY,
} from './MotionPrimitives';

type ExamFilter = 'all' | 'unanswered' | 'incorrect';

export function TrackMasteryView() {
  const {
    lang,
    t,
    activeMasteryLanguageId,
    activeMasteryTab,
    setActiveMasteryTab,
    openLanguage,
    openTrackMastery,
    setSelectedLanguageId,
    isTrackVideoUnlocked,
    isTrackVideoWatched,
    markTrackVideoWatched,
    isProjectUnlocked,
    isProjectCompleted,
    openGraduationProject,
    isTrackExamUnlocked,
    isTrackExamPassed,
    trackExamScores,
    recordTrackExamScore,
    isLanguageUnlocked,
    setView,
  } = useApp();

  const language =
    languages.find((l) => l.id === activeMasteryLanguageId) ?? languages[0];
  const langIdx = languages.findIndex((l) => l.id === language.id);
  const nextLanguage =
    langIdx >= 0 && langIdx < languages.length - 1 ? languages[langIdx + 1] : null;
  const langUnlocked = isLanguageUnlocked(language.id);

  const videoSpec = useMemo(
    () => getTrackVideoForLanguage(language.id),
    [language.id]
  );
  const examQuestions = useMemo(
    () => getTrackExamQuestions(language.id),
    [language.id]
  );

  const videoDone = isTrackVideoWatched(language.id);
  const projectUnlocked = isProjectUnlocked(language.id);
  const projectDone = isProjectCompleted(language.id);
  const examUnlocked = isTrackExamUnlocked(language.id);
  const examDone = isTrackExamPassed(language.id);
  const bestExamScore = trackExamScores[language.id];
  const unlockedVideoTracks = languages.filter((l) => isTrackVideoUnlocked(l.id));

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [examFilter, setExamFilter] = useState<ExamFilter>('all');
  const [examSubmitNonce, setExamSubmitNonce] = useState(0);

  // Reset local exam UI state when changing track
  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setExamFilter('all');
  }, [language.id]);

  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const answeredCount = examQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = examQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
  const currentScorePercent =
    examQuestions.length > 0 ? Math.round((correctCount / examQuestions.length) * 100) : 0;
  const passedCurrentRun = submitted && currentScorePercent >= TRACK_EXAM_PASS_PERCENT;
  const canSubmit = examQuestions.length > 0 && answeredCount === examQuestions.length;

  const filteredQuestions = useMemo(() => {
    if (examFilter === 'unanswered') {
      return examQuestions.filter((q) => answers[q.id] === undefined);
    }
    if (examFilter === 'incorrect' && submitted) {
      return examQuestions.filter((q) => answers[q.id] !== q.correctIndex);
    }
    return examQuestions;
  }, [examQuestions, examFilter, answers, submitted]);

  const handleExamSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    setExamSubmitNonce((n) => n + 1);
    recordTrackExamScore(language.id, currentScorePercent);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setExamFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToQuestion = (qId: string) => {
    if (examFilter !== 'all') {
      setExamFilter('all');
    }
    window.setTimeout(() => {
      const el = document.getElementById(`exam-q-${qId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 30);
  };

  const difficultyLabel = (diff: 'applied' | 'debug' | 'synthesis') => {
    if (diff === 'debug') return t.trackMastery.difficultyDebug;
    if (diff === 'synthesis') return t.trackMastery.difficultySynthesis;
    return t.trackMastery.difficultyApplied;
  };

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Breadcrumb + Quick Track Video Switcher */}
      <div className="border-b border-[#E7E7E7] pb-5 dark:border-[#262626]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (langUnlocked) {
                openLanguage(language.id);
              } else {
                setSelectedLanguageId(null);
                setView('roadmap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>
              {langUnlocked
                ? `${t.trackMastery.backToChapters}: ${language.title[lang]}`
                : t.roadmap.backToLanguages}
            </span>
          </button>

          {unlockedVideoTracks.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {unlockedVideoTracks.map((track) => {
                const isCurrentTrack = track.id === language.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => openTrackMastery(track.id, 'video')}
                    className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isCurrentTrack
                        ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                        : 'border-[#E7E7E7] bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111] dark:border-[#2A2A2A] dark:bg-[#191919] dark:text-[#CCCCCC] dark:hover:border-white'
                    }`}
                  >
                    {track.number}. {track.title[lang]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-[#777777] uppercase dark:text-[#A3A3A3]">
              {t.trackMastery.kicker} · {language.title[lang]}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-white">
              {activeMasteryTab === 'video' && videoSpec
                ? videoSpec.title[lang]
                : t.trackMastery.examTitle}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-[#777777] dark:text-[#A3A3A3]">
              {activeMasteryTab === 'video' && videoSpec
                ? videoSpec.subtitle[lang]
                : t.trackMastery.examSubtitle}
            </p>
          </div>
        </div>

        {/* 3-Step Track Finale Stepper */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {/* Step 1: Full-Track + VS Code Video */}
          <button
            type="button"
            onClick={() => setActiveMasteryTab('video')}
            className={`flex items-center justify-between gap-3 rounded border p-3.5 text-start transition-colors ${
              activeMasteryTab === 'video'
                ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:border-white'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {videoDone ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate text-xs font-semibold">
                {t.trackMastery.stepVideoLabel}
              </span>
            </div>
            <span className="shrink-0 font-mono text-[11px] opacity-80">
              {videoDone ? t.roadmap.statusCompleted : t.roadmap.videoReadyLabel}
            </span>
          </button>

          {/* Step 2: Graduation Project (requires chapters + video!) */}
          <button
            type="button"
            disabled={!projectUnlocked}
            onClick={() => openGraduationProject(language.id)}
            className={`flex items-center justify-between gap-3 rounded border p-3.5 text-start transition-colors ${
              !projectUnlocked
                ? 'cursor-not-allowed border-[#E7E7E7] bg-[#F5F5F5] text-[#777777] opacity-65 dark:border-[#262626] dark:bg-[#141414]'
                : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:border-white'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {projectDone ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : !projectUnlocked ? (
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate text-xs font-semibold">
                {t.trackMastery.stepProjectLabel}
              </span>
            </div>
            <span className="shrink-0 font-mono text-[11px] opacity-80">
              {projectDone
                ? t.roadmap.graduationCompletedLabel
                : projectUnlocked
                  ? t.roadmap.graduationReadyLabel
                  : t.roadmap.statusLocked}
            </span>
          </button>

          {/* Step 3: 30-Question Mastery Exam (requires chapters + video!) */}
          <button
            type="button"
            disabled={!examUnlocked}
            onClick={() => setActiveMasteryTab('exam')}
            className={`flex items-center justify-between gap-3 rounded border p-3.5 text-start transition-colors ${
              !examUnlocked
                ? 'cursor-not-allowed border-[#E7E7E7] bg-[#F5F5F5] text-[#777777] opacity-65 dark:border-[#262626] dark:bg-[#141414]'
                : activeMasteryTab === 'exam'
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:border-white'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {examDone ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : !examUnlocked ? (
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate text-xs font-semibold">
                {t.trackMastery.stepExamLabel}
              </span>
            </div>
            <span className="shrink-0 font-mono text-[11px] tabular-nums opacity-80">
              {bestExamScore !== undefined
                ? `${bestExamScore}%`
                : examUnlocked
                  ? t.roadmap.examReadyLabel
                  : t.roadmap.statusLocked}
            </span>
          </button>
        </div>
      </div>

      {/* Main Tab Body */}
      <AnimatePresence mode="wait">
        {activeMasteryTab === 'video' && videoSpec && (
          <motion.div
            key={`mastery-video-${language.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
            className="mt-8 space-y-8"
          >
            {videoDone && (
              <div className="flex flex-col justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-5 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]">
                <div>
                  <h2 className="text-sm font-bold text-[#111111] dark:text-white">
                    {t.trackMastery.videoCompletedTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#555555] dark:text-[#A3A3A3]">
                    {t.trackMastery.videoCompletedDesc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {projectUnlocked && (
                    <button
                      type="button"
                      onClick={() => openGraduationProject(language.id)}
                      className="inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-4 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                    >
                      <span>{t.trackMastery.proceedToProjectBtn}</span>
                      <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  {examUnlocked && (
                    <button
                      type="button"
                      onClick={() => setActiveMasteryTab('exam')}
                      className="inline-flex h-9 items-center gap-1.5 rounded border border-[#111111] bg-white px-4 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-white dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]"
                    >
                      <span>{t.trackMastery.proceedToExamBtn}</span>
                      <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <TrackVideoPlayer
              spec={videoSpec}
              isWatched={videoDone}
              onVerifiedComplete={() => markTrackVideoWatched(language.id)}
            />
          </motion.div>
        )}

        {activeMasteryTab === 'exam' && (
          <motion.div
            key={`mastery-exam-${language.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
            className="mt-8 space-y-6"
          >
            {!examUnlocked ? (
              <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-8 text-center dark:border-[#262626] dark:bg-[#191919]">
                <Lock
                  className="mx-auto h-6 w-6 text-[#777777] dark:text-[#A3A3A3]"
                  aria-hidden="true"
                />
                <h2 className="mt-3 text-base font-bold text-[#111111] dark:text-white">
                  {t.trackMastery.examLockedTitle}
                </h2>
                <p className="mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-[#555555] dark:text-[#A3A3A3]">
                  {t.trackMastery.examLockedDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveMasteryTab('video')}
                  className="mt-5 inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-4 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111]"
                >
                  <span>{t.trackMastery.goToVideoBtn}</span>
                </button>
              </div>
            ) : (
              <>
                {/* Sticky Exam Progress + Navigator Panel */}
                <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 dark:border-[#262626] dark:bg-[#191919]">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold text-[#111111] dark:text-white">
                        {t.trackMastery.examNavigatorTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#777777] dark:text-[#A3A3A3]">
                        {t.trackMastery.passRequirementLabel} · {t.trackMastery.answeredCountLabel}:{' '}
                        <span className="font-mono font-semibold tabular-nums text-[#111111] dark:text-white">
                          {answeredCount}/{examQuestions.length}
                        </span>
                      </p>
                    </div>

                    {/* Filter Controls (max 3 clean tabs) */}
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'all', label: t.trackMastery.filterAllQuestions },
                          { id: 'unanswered', label: t.trackMastery.filterUnanswered },
                          ...(submitted
                            ? [{ id: 'incorrect' as const, label: t.trackMastery.filterIncorrect }]
                            : []),
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setExamFilter(f.id)}
                          className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                            examFilter === f.id
                              ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                              : 'border-[#E7E7E7] bg-white text-[#555555] hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-[#CCCCCC]'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Progress Strip */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E7E7E7] dark:bg-[#2A2A2A]">
                    <motion.div
                      className="h-full bg-[#111111] dark:bg-white"
                      initial={{ width: '0%' }}
                      animate={{
                        width: `${examQuestions.length > 0 ? Math.round((answeredCount / examQuestions.length) * 100) : 0}%`,
                      }}
                      transition={SPRING_SNAPPY}
                    />
                  </div>

                  {/* 1..30 Grid Quick Jump */}
                  <div className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10 lg:grid-cols-15">
                    {examQuestions.map((q, idx) => {
                      const isAnswered = answers[q.id] !== undefined;
                      const isRight = submitted && answers[q.id] === q.correctIndex;
                      const isWrong = submitted && answers[q.id] !== q.correctIndex;

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => scrollToQuestion(q.id)}
                          className={`flex h-7 items-center justify-center rounded border font-mono text-[11px] tabular-nums transition-colors ${
                            isRight
                              ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                              : isWrong
                                ? 'border-[#777777] bg-[#EAEAEA] text-[#111111] line-through dark:border-[#666666] dark:bg-[#262626] dark:text-[#A3A3A3]'
                                : isAnswered
                                  ? 'border-[#111111] bg-white font-semibold text-[#111111] dark:border-white dark:bg-[#111111] dark:text-white'
                                  : 'border-[#E7E7E7] bg-white text-[#777777] hover:border-[#111111] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#A3A3A3]'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Graded Result Banner at Top when Submitted */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={SPRING_SNAPPY}
                    className="space-y-4"
                  >
                    {passedCurrentRun && (
                      <MilestoneCelebration
                        active
                        triggerKey={`track-exam-pass-${language.id}-${examSubmitNonce}`}
                        title={t.trackMastery.examPassedTitle}
                        subtitle={`${t.trackMastery.scoreBreakdownLabel}: ${currentScorePercent}% (${correctCount}/${examQuestions.length})`}
                      />
                    )}

                    <div className="flex flex-col justify-between gap-4 rounded border border-[#111111] bg-white p-5 sm:flex-row sm:items-center dark:border-white dark:bg-[#191919]">
                      <div>
                        <p className="font-mono text-base font-bold tabular-nums text-[#111111] dark:text-white">
                          {t.trackMastery.scoreBreakdownLabel}:{' '}
                          <AnimatedNumber value={currentScorePercent} suffix="%" /> ({correctCount}/
                          {examQuestions.length})
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#A3A3A3]">
                          {passedCurrentRun
                            ? t.trackMastery.examPassedDesc
                            : t.trackMastery.examFailedDesc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleRetake}
                          className="inline-flex h-9 items-center gap-1.5 rounded border border-[#111111] px-4 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] dark:border-white dark:text-white dark:hover:bg-[#222222]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.trackMastery.retakeExamBtn}</span>
                        </button>

                        {!projectDone ? (
                          <button
                            type="button"
                            onClick={() => openGraduationProject(language.id)}
                            className="inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-4 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111]"
                          >
                            <span>{t.trackMastery.proceedToProjectBtn}</span>
                            <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ) : nextLanguage && isLanguageUnlocked(nextLanguage.id) ? (
                          <button
                            type="button"
                            onClick={() => openLanguage(nextLanguage.id)}
                            className="inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-4 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111]"
                          >
                            <span>
                              {t.trackMastery.nextTrackBtn}: {nextLanguage.title[lang]}
                            </span>
                            <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setView('dashboard');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-4 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111]"
                          >
                            <span>{t.trackMastery.allTracksCompletedBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Exam Question Cards */}
                <div className="space-y-5">
                  {filteredQuestions.map((q) => {
                    const globalIdx = examQuestions.findIndex((item) => item.id === q.id);
                    const picked = answers[q.id];
                    const isRight = submitted && picked === q.correctIndex;

                    return (
                      <article
                        key={q.id}
                        id={`exam-q-${q.id}`}
                        className="rounded border border-[#E7E7E7] bg-white p-5 sm:p-6 dark:border-[#262626] dark:bg-[#191919]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold tabular-nums text-[#111111] dark:text-white">
                              Q{String(globalIdx + 1).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{q.topicTag[lang]}</span>
                          </div>
                          <span className="font-mono text-[11px]">
                            {difficultyLabel(q.difficulty)}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-sm leading-relaxed font-semibold text-[#111111] sm:text-[15px] dark:text-white">
                          {q.question[lang]}
                        </h3>

                        {q.codeSnippet && (
                          <pre className="code-ltr mt-3 overflow-x-auto rounded border border-[#E7E7E7] bg-[#111111] p-3.5 font-mono text-xs leading-6 text-[#F5F5F5] dark:border-[#2A2A2A]">
                            <code>{q.codeSnippet}</code>
                          </pre>
                        )}

                        <div className="mt-4 space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const selected = picked === optIdx;
                            const isCorrectOpt = optIdx === q.correctIndex;

                            let optionClasses =
                              'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-white dark:hover:border-white';

                            if (!submitted && selected) {
                              optionClasses =
                                'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]';
                            } else if (submitted && isCorrectOpt) {
                              optionClasses =
                                'border-[#111111] bg-[#F5F5F5] font-medium text-[#111111] dark:border-white dark:bg-[#222222] dark:text-white';
                            } else if (submitted && selected && !isCorrectOpt) {
                              optionClasses =
                                'border-[#777777] bg-[#FAFAFA] text-[#777777] dark:border-[#444444] dark:bg-[#111111] dark:text-[#A3A3A3]';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                }
                                className={`flex w-full items-start justify-between gap-3 rounded border px-4 py-3 text-start text-xs leading-relaxed transition-colors sm:text-sm ${optionClasses}`}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="mt-0.5 font-mono text-[11px] font-semibold opacity-75">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span>{opt[lang]}</span>
                                </div>
                                {submitted && isCorrectOpt && (
                                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                )}
                                {submitted && selected && !isCorrectOpt && (
                                  <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {submitted && (
                          <div
                            className={`mt-4 rounded border p-3.5 text-xs leading-relaxed ${
                              isRight
                                ? 'border-[#111111] bg-[#F5F5F5] text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white'
                                : 'border-[#E7E7E7] bg-[#FAFAFA] text-[#333333] dark:border-[#2A2A2A] dark:bg-[#111111] dark:text-[#D4D4D4]'
                            }`}
                          >
                            <p className="font-semibold">
                              {isRight ? t.lesson.correctLabel : t.lesson.incorrectLabel} ·{' '}
                              {t.lesson.explanationLabel}:
                            </p>
                            <p className="mt-1">{q.explanation[lang]}</p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>

                {/* Bottom Submit Bar */}
                {!submitted && (
                  <div className="flex flex-col justify-between gap-3 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 sm:flex-row sm:items-center dark:border-[#262626] dark:bg-[#191919]">
                    <p className="text-xs text-[#555555] dark:text-[#A3A3A3]">
                      {t.trackMastery.submitExamHint} ({answeredCount}/{examQuestions.length})
                    </p>
                    <button
                      type="button"
                      disabled={!canSubmit}
                      onClick={handleExamSubmit}
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded bg-[#111111] px-6 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                    >
                      {t.trackMastery.submitExamBtn}
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
