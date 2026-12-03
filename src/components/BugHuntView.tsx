import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bug, Check, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLearningPathById } from '../data/learningPaths';
import { bugHuntChallenges, SandboxChallengeSpec } from '../data/practiceLabData';
import { PlaygroundStarter } from '../data/types';
import {
  getPracticeLabContext,
  LabScopeMode,
  organizeChallengesForContext,
  PracticeLabContext,
} from '../utils/labAdaptation';
import { InteractiveSandboxStudio } from './InteractiveSandboxStudio';

function loadDraft(challenge: SandboxChallengeSpec): PlaygroundStarter {
  try {
    const raw = localStorage.getItem(`codepath_lab_draft_${challenge.id}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlaygroundStarter>;
      if (parsed && typeof parsed === 'object') {
        return {
          html: typeof parsed.html === 'string' ? parsed.html : challenge.starter.html,
          css: typeof parsed.css === 'string' ? parsed.css : challenge.starter.css,
          js: typeof parsed.js === 'string' ? parsed.js : challenge.starter.js,
        };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { ...challenge.starter };
}

interface BugHuntViewProps {
  labContext?: PracticeLabContext;
  scopeMode?: LabScopeMode;
  onSetScopeMode?: (mode: LabScopeMode) => void;
}

export function BugHuntView({
  labContext: providedContext,
  scopeMode = 'synced',
  onSetScopeMode,
}: BugHuntViewProps) {
  const {
    t,
    lang,
    activeLessonId,
    completedLessons,
    openLesson,
    isLessonUnlocked,
    selectedGoalPath,
    completedBugHunts,
    markBugHuntCompleted,
    activeLabChallengeId,
    setActiveLabChallengeId,
    notifyCloudDirty,
  } = useApp();

  const activePath = getLearningPathById(selectedGoalPath);

  const labContext = useMemo(
    () => providedContext ?? getPracticeLabContext(activeLessonId, completedLessons),
    [providedContext, activeLessonId, completedLessons]
  );

  const organized = useMemo(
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

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (
      activeLabChallengeId &&
      organized.visible.some((item) => item.challenge.id === activeLabChallengeId)
    ) {
      return activeLabChallengeId;
    }
    return organized.recommendedId;
  });

  useEffect(() => {
    if (
      activeLabChallengeId &&
      organized.visible.some((item) => item.challenge.id === activeLabChallengeId)
    ) {
      setSelectedId(activeLabChallengeId);
      return;
    }
    if (!organized.visible.some((item) => item.challenge.id === selectedId)) {
      setSelectedId(organized.recommendedId);
    }
  }, [activeLabChallengeId, organized.visible, organized.recommendedId, selectedId]);

  const activeEntry =
    organized.visible.find((item) => item.challenge.id === selectedId) ??
    organized.visible[0] ??
    organized.allEnriched[0];
  const activeChallenge = activeEntry.challenge;

  const [code, setCode] = useState<PlaygroundStarter>(() => loadDraft(activeChallenge));

  useEffect(() => {
    setCode(loadDraft(activeChallenge));
  }, [activeChallenge.id]);

  const handleCodeChange = (next: PlaygroundStarter) => {
    setCode(next);
    try {
      localStorage.setItem(`codepath_lab_draft_${activeChallenge.id}`, JSON.stringify(next));
      notifyCloudDirty();
    } catch {
      // Ignore quota errors
    }
  };

  const handleReset = () => {
    const fresh = { ...activeChallenge.starter };
    setCode(fresh);
    try {
      localStorage.removeItem(`codepath_lab_draft_${activeChallenge.id}`);
    } catch {
      // Ignore
    }
  };

  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6">
      {/* Challenge Selector Grid */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {organized.visible.map(({ challenge: ch, tier, unlockChapter, unlockLanguage }) => {
          const active = ch.id === activeChallenge.id;
          const solved = completedBugHunts.includes(ch.id);
          const matchesGoal =
            selectedGoalPath !== 'all' && activePath.recommendedBugHunts.includes(ch.id);

          const isHighlighted = tier === 'exact-lesson' || tier === 'current-chapter';
          const tierLabel =
            tier === 'exact-lesson'
              ? t.lab.fitExactLessonBadge
              : tier === 'current-chapter'
                ? t.lab.fitCurrentChapterBadge
                : tier === 'ready'
                  ? t.lab.fitReadyBadge
                  : `${t.lab.fitAheadBadgePrefix} ${unlockLanguage.name} ${t.lab.reachedChapterPrefix} ${unlockChapter.number}`;

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setSelectedId(ch.id);
                setActiveLabChallengeId(ch.id);
              }}
              className={`flex flex-col justify-between rounded border p-4 text-start transition-colors ${
                active
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:bg-[#222222]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-mono uppercase opacity-80">
                    <Bug className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {ch.targetLanguageId} · {ch.focusArea}
                    </span>
                    {matchesGoal && <span>· {t.paths.matchesPathBadge}</span>}
                  </span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.lab.solvedLabel}</span>
                    </span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                      isHighlighted
                        ? active
                          ? 'bg-white/20 text-white dark:bg-[#111111]/15 dark:text-[#111111]'
                          : 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : active
                          ? 'bg-white/10 text-[#E7E7E7] dark:bg-[#111111]/10 dark:text-[#333333]'
                          : 'bg-[#F5F5F5] text-[#555555] dark:bg-[#262626] dark:text-[#D4D4D4]'
                    }`}
                  >
                    {isHighlighted && (
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    )}
                    <span>{tierLabel}</span>
                  </span>
                </div>

                <p className="mt-2 text-sm font-semibold">{ch.title[lang]}</p>
              </div>
              <p
                className={`mt-1.5 line-clamp-2 text-xs ${
                  active
                    ? 'text-[#CCCCCC] dark:text-[#555555]'
                    : 'text-[#777777] dark:text-[#A3A3A3]'
                }`}
              >
                {ch.summary[lang]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Fallback or Upcoming Challenges Notice */}
      {organized.usedChapterFallback && (
        <div className="rounded border border-[#E7E7E7] bg-white px-4 py-2 text-xs text-[#555555] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3]">
          {t.lab.chapterEmptyFallbackNotice}
        </div>
      )}

      {organized.hiddenAheadCount > 0 && onSetScopeMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-dashed border-[#D4D4D4] px-4 py-2.5 text-xs text-[#555555] dark:border-[#333333] dark:text-[#A3A3A3]">
          <span>
            {organized.hiddenAheadCount} {t.lab.hiddenUpcomingNotice}
          </span>
          <button
            type="button"
            onClick={() => onSetScopeMode('all')}
            className="font-medium text-[#111111] underline underline-offset-4 hover:opacity-80 dark:text-white"
          >
            {t.lab.showAllChallengesBtn}
          </button>
        </div>
      )}

      {/* Active Bug Brief */}
      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-[#111111] dark:text-white">
                {activeChallenge.title[lang]}
              </h2>
              <span className="rounded border border-[#E7E7E7] bg-white px-2 py-0.5 font-mono text-[11px] uppercase text-[#555555] dark:border-[#333333] dark:bg-[#141414] dark:text-[#A3A3A3]">
                {activeChallenge.difficulty === 'beginner'
                  ? t.lab.difficultyBeginner
                  : activeChallenge.difficulty === 'intermediate'
                    ? t.lab.difficultyIntermediate
                    : t.lab.difficultyAdvanced}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#333333] dark:text-[#D4D4D4]">
              {activeChallenge.goalBrief[lang]}
            </p>
          </div>

          {isLessonUnlocked(activeChallenge.relatedLessonId) ? (
            <button
              type="button"
              onClick={() => openLesson(activeChallenge.relatedLessonId)}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-[#111111] bg-white px-3 text-xs font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white dark:border-white dark:bg-[#141414] dark:text-white dark:hover:bg-white dark:hover:text-[#111111]"
            >
              <span>{t.lab.reviewRelatedLessonBtn}</span>
              <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span
              title={t.lab.lessonLockedHint}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs text-[#777777] opacity-80 dark:border-[#333333] dark:bg-[#141414] dark:text-[#A3A3A3]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lab.lessonLockedHint}</span>
            </span>
          )}
        </div>
      </div>

      <InteractiveSandboxStudio
        code={code}
        onCodeChange={handleCodeChange}
        onReset={handleReset}
        challenge={activeChallenge}
        isCompleted={completedBugHunts.includes(activeChallenge.id)}
        onPassed={markBugHuntCompleted}
        enablePersistenceKey={`codepath_lab_store_${activeChallenge.id}`}
      />
    </div>
  );
}
