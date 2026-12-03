import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  Code2,
  Compass,
  Cpu,
  FolderCode,
  Layers,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { flashcardsDeck } from '../data/flashcards';
import { getLearningPathById, VisualizerId } from '../data/learningPaths';
import { bugHuntChallenges, miniProjectChallenges } from '../data/practiceLabData';
import {
  getPracticeLabContext,
  LabScopeMode,
  organizeChallengesForContext,
  organizeFlashcardsForContext,
  PracticeLabFocusOptions,
} from '../utils/labAdaptation';
import { LabTab } from '../utils/progressSync';
import { BugHuntView } from './BugHuntView';
import { FlashcardsView } from './FlashcardsView';
import { MiniProjectsView } from './MiniProjectsView';
import { SPRING_SNAPPY } from './MotionPrimitives';
import { UnderTheHoodView } from './UnderTheHoodView';

type FocusSelection =
  | { type: 'reached' }
  | { type: 'active' }
  | { type: 'chapter'; chapterId: string };

export function PracticeLabView() {
  const {
    t,
    lang,
    activeLessonId,
    completedLessons,
    openLesson,
    loadStarterInPlayground,
    activeLabTab,
    setActiveLabTab,
    activeLabChallengeId,
    setActiveLabChallengeId,
    selectedGoalPath,
    completedBugHunts,
    completedMiniProjects,
    flashcardReviews,
  } = useApp();

  const [scopeMode, setScopeMode] = useState<LabScopeMode>('synced');
  const [focusSelection, setFocusSelection] = useState<FocusSelection>({ type: 'reached' });
  const [selectedTagIdx, setSelectedTagIdx] = useState<number | null>(null);

  const activePath = getLearningPathById(selectedGoalPath);

  const focusOptions: PracticeLabFocusOptions | undefined = useMemo(() => {
    if (focusSelection.type === 'active') return { preferActiveLesson: true };
    if (focusSelection.type === 'chapter') return { focusChapterId: focusSelection.chapterId };
    return undefined;
  }, [focusSelection]);

  const labContext = useMemo(
    () => getPracticeLabContext(activeLessonId, completedLessons, focusOptions),
    [activeLessonId, completedLessons, focusOptions]
  );

  useEffect(() => {
    setSelectedTagIdx(null);
  }, [labContext.currentLesson.id]);

  const handleFocusChange = (next: FocusSelection) => {
    setFocusSelection(next);
    setActiveLabChallengeId(undefined);
  };

  const bugPlan = useMemo(
    () =>
      organizeChallengesForContext(
        bugHuntChallenges,
        labContext,
        scopeMode,
        completedBugHunts,
        activePath.recommendedBugHunts
      ),
    [labContext, scopeMode, completedBugHunts, activePath.recommendedBugHunts]
  );

  const projectPlan = useMemo(
    () =>
      organizeChallengesForContext(
        miniProjectChallenges,
        labContext,
        scopeMode,
        completedMiniProjects,
        activePath.recommendedMiniProjects
      ),
    [labContext, scopeMode, completedMiniProjects, activePath.recommendedMiniProjects]
  );

  const flashcardPlan = useMemo(
    () => organizeFlashcardsForContext(flashcardsDeck, labContext, scopeMode),
    [labContext, scopeMode]
  );

  const dueFlashcardsCount = useMemo(() => {
    const now = Date.now();
    return flashcardPlan.cards.filter((c) => {
      const rec = flashcardReviews[c.id];
      return !rec || rec.dueAt <= now;
    }).length;
  }, [flashcardPlan.cards, flashcardReviews]);

  const initialVisualizer: VisualizerId =
    activeLabChallengeId === 'box-model' ||
    activeLabChallengeId === 'event-loop' ||
    activeLabChallengeId === 'http-lifecycle'
      ? activeLabChallengeId
      : labContext.recommendedVisualizer.id;

  const visibleBugsSolved = bugPlan.visible.filter((b) =>
    completedBugHunts.includes(b.challenge.id)
  ).length;
  const visibleProjectsSolved = projectPlan.visible.filter((p) =>
    completedMiniProjects.includes(p.challenge.id)
  ).length;

  const tabs: {
    id: LabTab;
    label: string;
    Icon: typeof Bug;
    badge?: string;
  }[] = [
    {
      id: 'bughunt',
      label: t.lab.tabBugHunt,
      Icon: Bug,
      badge: `${visibleBugsSolved}/${bugPlan.visible.length}`,
    },
    {
      id: 'projects',
      label: t.lab.tabProjects,
      Icon: FolderCode,
      badge: `${visibleProjectsSolved}/${projectPlan.visible.length}`,
    },
    {
      id: 'visualizers',
      label: t.lab.tabVisualizers,
      Icon: Cpu,
    },
    {
      id: 'flashcards',
      label: t.lab.tabFlashcards,
      Icon: Layers,
      badge: `${dueFlashcardsCount}`,
    },
  ];

  const subtitle =
    activeLabTab === 'bughunt'
      ? t.lab.bugHuntSubtitle
      : activeLabTab === 'projects'
        ? t.lab.projectsSubtitle
        : activeLabTab === 'visualizers'
          ? t.lab.visualizersSubtitle
          : t.lab.flashcardsSubtitle;

  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const recommendedBug =
    bugHuntChallenges.find((c) => c.id === bugPlan.recommendedId) ?? bugHuntChallenges[0];
  const recommendedProject =
    miniProjectChallenges.find((c) => c.id === projectPlan.recommendedId) ??
    miniProjectChallenges[0];

  const visualizerLabel =
    labContext.recommendedVisualizer.id === 'box-model'
      ? t.visualizers.boxModelTab
      : labContext.recommendedVisualizer.id === 'event-loop'
        ? t.visualizers.eventLoopTab
        : t.visualizers.httpTab;

  const hasSeparateActiveLesson =
    labContext.activeLesson.id !== labContext.reachedLesson.id;

  const tagSpecs = labContext.currentLesson.tagSpecs ?? [];
  const rawTags = labContext.currentLesson.tags ?? [];
  const focusedTag =
    selectedTagIdx !== null ? tagSpecs[selectedTagIdx] ?? null : null;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E7E7E7] pb-6 md:flex-row md:items-end dark:border-[#262626]">
        <div>
          <p className="font-mono text-xs font-medium text-[#777777] dark:text-[#A3A3A3]">
            {t.lab.kicker}
            {selectedGoalPath !== 'all' ? ` · ${activePath.title[lang]}` : ''}
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-white">
            {t.lab.title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#777777] dark:text-[#A3A3A3]">
            {subtitle}
          </p>
        </div>

        {/* Lab Mode Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {tabs.map(({ id, label, Icon, badge }) => {
            const active = activeLabTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveLabTab(id)}
                className={`relative inline-flex items-center gap-1.5 rounded border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#111111] text-white dark:border-white dark:text-[#111111]'
                    : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="practice-lab-tab-bg"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded bg-[#111111] dark:bg-white"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{label}</span>
                {badge !== undefined && (
                  <span className="relative z-10 font-mono text-[11px] tabular-nums opacity-80">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Curriculum-Synced Reached Lesson & Chapter Focus Studio */}
      <div className="mt-5 space-y-3.5 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-4 sm:p-5 dark:border-[#262626] dark:bg-[#191919]">
        {/* Row 1: Reached Context + Chapter Switcher + Scope Filter */}
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-[11px] font-medium text-white dark:border-white dark:bg-white dark:text-[#111111]">
                <Compass className="h-3 w-3" aria-hidden="true" />
                <span>{t.lab.syncedContextLabel}</span>
              </span>
              <span className="font-mono font-semibold text-[#111111] dark:text-white">
                {labContext.currentLanguage.name} · {t.lab.reachedChapterPrefix}{' '}
                {labContext.currentChapter.number}
              </span>
              <span className="text-[#555555] dark:text-[#D4D4D4]">
                {labContext.currentChapter.title[lang]}
              </span>
              <span className="font-mono text-[11px] text-[#777777] tabular-nums dark:text-[#A3A3A3]">
                · {t.lab.chapterProgressLabel}: {labContext.chapterCompletedCount}/
                {labContext.chapterTotalCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#555555] dark:text-[#A3A3A3]">
              <strong className="text-[#111111] dark:text-white">
                {t.lab.currentLessonPrefix}:
              </strong>
              <span>{labContext.currentLesson.title[lang]}</span>
              {hasSeparateActiveLesson && (
                <span className="inline-flex rounded border border-[#E7E7E7] bg-white p-0.5 dark:border-[#333333] dark:bg-[#141414]">
                  <button
                    type="button"
                    onClick={() => handleFocusChange({ type: 'reached' })}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      focusSelection.type === 'reached'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white'
                    }`}
                  >
                    {t.lab.reachedFrontierBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFocusChange({ type: 'active' })}
                    className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      focusSelection.type === 'active'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white'
                    }`}
                  >
                    {t.lab.lastOpenedBtn}
                  </button>
                </span>
              )}
            </div>
          </div>

          {/* Right Controls: Chapter Selector + 3-way Scope + Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {labContext.unlockedChapters.length > 1 && (
              <label className="inline-flex items-center gap-1.5 text-xs">
                <span className="sr-only">{t.lab.focusChapterLabel}</span>
                <select
                  aria-label={t.lab.focusChapterLabel}
                  value={labContext.currentChapter.id}
                  onChange={(e) =>
                    handleFocusChange({ type: 'chapter', chapterId: e.target.value })
                  }
                  className="h-8 max-w-[230px] rounded border border-[#E7E7E7] bg-white px-2.5 text-xs font-medium text-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                >
                  {labContext.unlockedChapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.languageId.toUpperCase()} · {t.lab.reachedChapterPrefix} {ch.number} —{' '}
                      {ch.title[lang]}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <div className="inline-flex rounded border border-[#E7E7E7] bg-white p-0.5 dark:border-[#333333] dark:bg-[#141414]">
              {(
                [
                  { id: 'chapter', label: t.lab.scopeChapterBtn },
                  { id: 'synced', label: t.lab.scopeSyncedBtn },
                  { id: 'all', label: t.lab.scopeAllBtn },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScopeMode(opt.id)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    scopeMode === opt.id
                      ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                      : 'text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => loadStarterInPlayground(labContext.recommendedLessonStarter)}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lab.drillInPlaygroundBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => openLesson(labContext.currentLesson.id)}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-[#111111] bg-white px-3 text-xs font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white dark:border-white dark:bg-[#141414] dark:text-white dark:hover:bg-white dark:hover:text-[#111111]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lab.resumeLessonBtn}</span>
              <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Row 2: Reached Lesson Concepts & Syntax Drill Strip */}
        {(tagSpecs.length > 0 || rawTags.length > 0) && (
          <div className="border-t border-[#E7E7E7] pt-3 dark:border-[#262626]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                {t.lab.lessonConceptsLabel}:
              </span>
              {tagSpecs.length > 0
                ? tagSpecs.map((spec, idx) => {
                    const active = selectedTagIdx === idx;
                    return (
                      <button
                        key={spec.tag}
                        type="button"
                        dir="ltr"
                        onClick={() => setSelectedTagIdx(active ? null : idx)}
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                            : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white'
                        }`}
                      >
                        {spec.tag}
                      </button>
                    );
                  })
                : rawTags.map((tagName) => (
                    <span
                      key={tagName}
                      dir="ltr"
                      className="rounded border border-[#E7E7E7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white"
                    >
                      {tagName}
                    </span>
                  ))}
            </div>

            {focusedTag && (
              <div className="mt-2.5 grid grid-cols-1 gap-3 rounded border border-[#E7E7E7] bg-white p-3 sm:grid-cols-2 dark:border-[#333333] dark:bg-[#141414]">
                <div>
                  <p
                    className="font-mono text-xs font-semibold text-[#111111] dark:text-white"
                    dir="ltr"
                  >
                    {focusedTag.syntax}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#D4D4D4]">
                    {focusedTag.description[lang]}
                  </p>
                </div>
                <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-2.5 text-xs leading-relaxed text-[#333333] dark:border-[#262626] dark:bg-[#111111] dark:text-[#D4D4D4]">
                  <span className="block font-mono text-[10px] font-semibold uppercase text-[#777777] dark:text-[#A3A3A3]">
                    {t.lesson.attributesLabel}
                  </span>
                  <span className="mt-1 block">{focusedTag.attributes[lang]}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Row 3: Best Next Practice Recommendations for Reached Chapter */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#E7E7E7] pt-3 dark:border-[#262626]">
          <span className="font-mono text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
            {t.lab.recommendedNextLabel}:
          </span>

          <button
            type="button"
            onClick={() => {
              setActiveLabChallengeId(recommendedBug.id);
              setActiveLabTab('bughunt');
            }}
            className="inline-flex items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs text-[#111111] transition-colors hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
          >
            <Bug className="h-3 w-3" aria-hidden="true" />
            <span>{recommendedBug.title[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveLabChallengeId(recommendedProject.id);
              setActiveLabTab('projects');
            }}
            className="inline-flex items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs text-[#111111] transition-colors hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
          >
            <FolderCode className="h-3 w-3" aria-hidden="true" />
            <span>{recommendedProject.title[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveLabChallengeId(labContext.recommendedVisualizer.id);
              setActiveLabTab('visualizers');
            }}
            className="inline-flex items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs text-[#111111] transition-colors hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
          >
            <Cpu className="h-3 w-3" aria-hidden="true" />
            <span>{visualizerLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveLabTab('flashcards')}
            className="inline-flex items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs text-[#111111] transition-colors hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>
              {t.lab.tabFlashcards} ({dueFlashcardsCount})
            </span>
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="mt-6">
        {activeLabTab === 'bughunt' && (
          <BugHuntView
            labContext={labContext}
            scopeMode={scopeMode}
            onSetScopeMode={setScopeMode}
          />
        )}
        {activeLabTab === 'projects' && (
          <MiniProjectsView
            labContext={labContext}
            scopeMode={scopeMode}
            onSetScopeMode={setScopeMode}
          />
        )}
        {activeLabTab === 'visualizers' && (
          <UnderTheHoodView
            initialVisualizer={initialVisualizer}
            labContext={labContext}
          />
        )}
        {activeLabTab === 'flashcards' && (
          <FlashcardsView
            labContext={labContext}
            scopeMode={scopeMode}
            onSetScopeMode={setScopeMode}
          />
        )}
      </div>
    </div>
  );
}

