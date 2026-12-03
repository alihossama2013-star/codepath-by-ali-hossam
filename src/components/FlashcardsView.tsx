import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import {
  FlashcardRating,
  flashcardsDeck,
  previewIntervalLabel,
} from '../data/flashcards';
import { FlashcardCategory, getLearningPathById } from '../data/learningPaths';
import {
  getPracticeLabContext,
  LabScopeMode,
  organizeFlashcardsForContext,
  PracticeLabContext,
} from '../utils/labAdaptation';
import { EASE_SETTLE } from './MotionPrimitives';

interface FlashcardsViewProps {
  labContext?: PracticeLabContext;
  scopeMode?: LabScopeMode;
  onSetScopeMode?: (mode: LabScopeMode) => void;
}

export function FlashcardsView({
  labContext: providedContext,
  scopeMode = 'synced',
  onSetScopeMode,
}: FlashcardsViewProps) {
  const {
    t,
    lang,
    activeLessonId,
    completedLessons,
    selectedGoalPath,
    flashcardReviews,
    reviewFlashcard,
    resetFlashcards,
  } = useApp();

  const activePath = getLearningPathById(selectedGoalPath);

  const labContext = useMemo(
    () => providedContext ?? getPracticeLabContext(activeLessonId, completedLessons),
    [providedContext, activeLessonId, completedLessons]
  );

  const organized = useMemo(
    () => organizeFlashcardsForContext(flashcardsDeck, labContext, scopeMode),
    [labContext, scopeMode]
  );

  const [categoryFilter, setCategoryFilter] = useState<FlashcardCategory | 'all'>(() => {
    const recCat = activePath.recommendedFlashcardCategory;
    if (
      scopeMode !== 'chapter' &&
      recCat !== 'all' &&
      organized.cards.some((c) => c.category === recCat)
    ) {
      return recCat;
    }
    return 'all';
  });
  const [dueOnly, setDueOnly] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [cursorIndex, setCursorIndex] = useState(0);

  useEffect(() => {
    const recCat = activePath.recommendedFlashcardCategory;
    if (
      scopeMode !== 'chapter' &&
      recCat !== 'all' &&
      organized.cards.some((c) => c.category === recCat)
    ) {
      setCategoryFilter(recCat);
    } else {
      setCategoryFilter('all');
    }
    setCursorIndex(0);
    setFlipped(false);
  }, [activePath.recommendedFlashcardCategory, organized.cards, scopeMode]);

  const now = useMemo(() => Date.now(), [flashcardReviews, scopeMode, categoryFilter, dueOnly]);

  const stats = useMemo(() => {
    let dueCount = 0;
    let reviewedCount = 0;
    for (const card of organized.cards) {
      const rec = flashcardReviews[card.id];
      if (!rec || rec.dueAt <= now) dueCount++;
      if (rec && rec.totalReviews > 0) reviewedCount++;
    }
    return { dueCount, reviewedCount, total: organized.cards.length };
  }, [organized.cards, flashcardReviews, now]);

  const deckCards = useMemo(() => {
    return organized.cards.filter((card) => {
      if (categoryFilter !== 'all' && card.category !== categoryFilter) return false;
      if (dueOnly) {
        const rec = flashcardReviews[card.id];
        if (rec && rec.dueAt > now) return false;
      }
      return true;
    });
  }, [organized.cards, categoryFilter, dueOnly, flashcardReviews, now]);

  const activeCard = deckCards[cursorIndex % Math.max(1, deckCards.length)] ?? null;
  const activeRecord = activeCard ? flashcardReviews[activeCard.id] : undefined;
  const activeFit = activeCard ? organized.fitMap[activeCard.id] : undefined;

  const handleRate = useCallback(
    (rating: FlashcardRating) => {
      if (!activeCard) return;
      reviewFlashcard(activeCard.id, rating);
      setFlipped(false);
      setCursorIndex((i) => (deckCards.length > 1 ? (i + 1) % deckCards.length : 0));
    },
    [activeCard, deckCards.length, reviewFlashcard]
  );

  // Keyboard shortcuts: Space to flip, 1-4 to rate when flipped
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.code === 'Space' && activeCard) {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && activeCard) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCard, flipped, handleRate]);

  const categories: { id: FlashcardCategory | 'all'; label: string }[] = [
    { id: 'all', label: t.flashcards.categoryAll },
    {
      id: 'js-arrays-async',
      label: lang === 'ar' ? 'مصفوفات JS واللا تزامن' : 'JS Arrays & Async',
    },
    {
      id: 'css-layout-specificity',
      label: lang === 'ar' ? 'تخطيط CSS والأولوية' : 'CSS Layout & Specificity',
    },
    {
      id: 'react-typescript',
      label: t.flashcards.reactCategory,
    },
    { id: 'http-apis', label: lang === 'ar' ? 'بروتوكول HTTP و APIs' : 'HTTP & APIs' },
    {
      id: 'browser-dom-a11y',
      label: lang === 'ar' ? 'المتصفح و DOM والإتاحة' : 'Browser, DOM & A11y',
    },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: organized.cards.length };
    for (const c of organized.cards) {
      counts[c.category] = (counts[c.category] ?? 0) + 1;
    }
    return counts;
  }, [organized.cards]);

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded border border-[#E7E7E7] bg-white p-4 dark:border-[#262626] dark:bg-[#191919]">
          <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.flashcards.dueQueueLabel}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#111111] tabular-nums dark:text-white">
            {stats.dueCount}
          </p>
        </div>
        <div className="rounded border border-[#E7E7E7] bg-white p-4 dark:border-[#262626] dark:bg-[#191919]">
          <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.flashcards.masteredLabel}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#111111] tabular-nums dark:text-white">
            {stats.reviewedCount} / {stats.total}
          </p>
        </div>
        <div className="rounded border border-[#E7E7E7] bg-white p-4 dark:border-[#262626] dark:bg-[#191919]">
          <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.flashcards.totalCardsLabel}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#111111] tabular-nums dark:text-white">
            {stats.total}
          </p>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E7E7] pb-4 dark:border-[#262626]">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const count = categoryCounts[cat.id] ?? 0;
            if (cat.id !== 'all' && count === 0) return null;
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.id);
                  setCursorIndex(0);
                  setFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                    : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSetScopeMode && (
            <button
              type="button"
              onClick={() => {
                onSetScopeMode(scopeMode === 'all' ? 'synced' : 'all');
                setCursorIndex(0);
                setFlipped(false);
              }}
              className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                scopeMode !== 'all'
                  ? 'border-[#111111] bg-[#F5F5F5] text-[#111111] dark:border-white dark:bg-[#262626] dark:text-white'
                  : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
              }`}
            >
              {scopeMode === 'chapter'
                ? t.lab.scopeChapterBtn
                : scopeMode === 'synced'
                  ? t.flashcards.reachedTopicsOnlyBtn
                  : `${t.flashcards.fullDeckBtn} (${flashcardsDeck.length})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setDueOnly((d) => !d);
              setCursorIndex(0);
              setFlipped(false);
            }}
            className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
              dueOnly
                ? 'border-[#111111] bg-[#F5F5F5] text-[#111111] dark:border-white dark:bg-[#262626] dark:text-white'
                : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
            }`}
          >
            {t.flashcards.dueOnlyBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              resetFlashcards();
              setCursorIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1 rounded border border-[#E7E7E7] px-2.5 py-1.5 text-xs text-[#777777] hover:text-[#111111] dark:border-[#333333] dark:text-[#A3A3A3] dark:hover:text-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{t.flashcards.resetScheduleBtn}</span>
          </button>
        </div>
      </div>

      {scopeMode !== 'all' && organized.hiddenAheadCount > 0 && (
        <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
          {organized.usedChapterFallback
            ? t.lab.chapterEmptyFallbackNotice
            : t.flashcards.showingReachedNotice}
        </p>
      )}

      {/* Active Flashcard Stage */}
      {!activeCard ? (
        <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-8 text-center dark:border-[#262626] dark:bg-[#191919]">
          <h3 className="text-lg font-semibold text-[#111111] dark:text-white">
            {t.flashcards.allCaughtUpTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#777777] dark:text-[#A3A3A3]">
            {t.flashcards.allCaughtUpDesc}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDueOnly(false);
                setCursorIndex(0);
              }}
              className="rounded bg-[#111111] px-5 py-2 text-xs font-medium text-white dark:bg-white dark:text-[#111111]"
            >
              {t.flashcards.reviewAllBtn}
            </button>
            {scopeMode !== 'all' && organized.hiddenAheadCount > 0 && onSetScopeMode && (
              <button
                type="button"
                onClick={() => {
                  onSetScopeMode('all');
                  setDueOnly(false);
                  setCursorIndex(0);
                }}
                className="rounded border border-[#111111] bg-white px-5 py-2 text-xs font-medium text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white"
              >
                {t.flashcards.fullDeckBtn} ({flashcardsDeck.length})
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCard.id}-${flipped}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE_SETTLE }}
              className="rounded border border-[#111111] bg-white p-6 sm:p-8 dark:border-[#333333] dark:bg-[#191919]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-[#111111] dark:text-white">
                    {activeCard.categoryLabel[lang]}
                  </span>
                  <span className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-2 py-0.5 font-mono text-[11px] text-[#555555] dark:border-[#333333] dark:bg-[#141414] dark:text-[#D4D4D4]">
                    {activeCard.chapterLabel[lang]}
                  </span>
                  {(activeFit === 'exact-lesson' || activeFit === 'current-chapter') && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-medium text-white dark:bg-white dark:text-[#111111]">
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>
                        {activeFit === 'exact-lesson'
                          ? t.lab.fitExactLessonBadge
                          : t.lab.fitCurrentChapterBadge}
                      </span>
                    </span>
                  )}
                </div>
                <span className="font-mono tabular-nums">
                  {(cursorIndex % deckCards.length) + 1} / {deckCards.length}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold leading-snug text-[#111111] dark:text-white">
                {activeCard.front[lang]}
              </h3>

              {activeCard.codeSnippet && (
                <pre
                  dir="ltr"
                  className="mt-4 overflow-x-auto rounded border border-[#262626] bg-[#111111] p-3.5 font-mono text-xs leading-5 text-[#F5F5F5]"
                >
                  {activeCard.codeSnippet}
                </pre>
              )}

              {!flipped ? (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="h-10 rounded bg-[#111111] px-6 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                  >
                    {t.flashcards.showAnswerBtn}
                  </button>
                </div>
              ) : (
                <div className="mt-6 space-y-4 border-t border-[#E7E7E7] pt-5 dark:border-[#262626]">
                  <p className="text-sm leading-relaxed text-[#333333] dark:text-[#E7E7E7]">
                    {activeCard.back[lang]}
                  </p>
                  <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3.5 py-2.5 text-xs text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-white">
                    <strong>{t.flashcards.takeawayLabel}:</strong> {activeCard.takeaway[lang]}
                  </div>

                  {/* Spaced Repetition Rating Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-2 sm:grid-cols-4">
                    {(
                      [
                        { id: 'again', label: t.flashcards.rateAgain },
                        { id: 'hard', label: t.flashcards.rateHard },
                        { id: 'good', label: t.flashcards.rateGood },
                        { id: 'easy', label: t.flashcards.rateEasy },
                      ] as const
                    ).map((btn, idx) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => handleRate(btn.id)}
                        className={`flex flex-col items-center rounded border px-3 py-2.5 transition-colors ${
                          btn.id === 'good'
                            ? 'border-[#111111] bg-[#111111] text-white hover:bg-[#2B2B2B] dark:border-white dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                            : 'border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:bg-[#222222]'
                        }`}
                      >
                        <span className="text-xs font-semibold">
                          {idx + 1}. {btn.label}
                        </span>
                        <span className="mt-0.5 font-mono text-[11px] opacity-75">
                          {previewIntervalLabel(activeRecord, btn.id, lang)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="text-center font-mono text-[11px] text-[#777777] dark:text-[#A3A3A3]">
            {t.flashcards.shortcutHint}
          </p>
        </div>
      )}
    </div>
  );
}
