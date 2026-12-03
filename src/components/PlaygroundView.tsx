import { useMemo, useState } from 'react';
import { BookOpen, Check, Save, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { playgroundTemplates } from '../data/curriculum';
import { sandboxChallenges, SandboxChallengeSpec } from '../data/practiceLabData';
import { PlaygroundStarter } from '../data/types';
import {
  getPracticeLabContext,
  LabScopeMode,
  organizeChallengesForContext,
} from '../utils/labAdaptation';
import { InteractiveSandboxStudio } from './InteractiveSandboxStudio';

type SandboxMode = 'freeplay' | string; // 'freeplay' or sandboxChallenge.id

export function PlaygroundView() {
  const {
    t,
    lang,
    activeLessonId,
    completedLessons,
    playgroundCode,
    setPlaygroundCode,
    savePlaygroundCode,
    completedSandboxTasks,
    markSandboxTaskCompleted,
  } = useApp();

  const [scopeMode, setScopeMode] = useState<LabScopeMode>('synced');

  const labContext = useMemo(
    () => getPracticeLabContext(activeLessonId, completedLessons),
    [activeLessonId, completedLessons]
  );

  const organizedSandbox = useMemo(
    () =>
      organizeChallengesForContext(
        sandboxChallenges,
        labContext,
        scopeMode,
        completedSandboxTasks
      ),
    [labContext, scopeMode, completedSandboxTasks]
  );

  const [mode, setMode] = useState<SandboxMode>('freeplay');
  const [challengeBuffers, setChallengeBuffers] = useState<Record<string, PlaygroundStarter>>(
    () => {
      const init: Record<string, PlaygroundStarter> = {};
      sandboxChallenges.forEach((ch) => {
        init[ch.id] = { ...ch.starter };
      });
      return init;
    }
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const activeChallenge: SandboxChallengeSpec | undefined =
    mode === 'freeplay' ? undefined : sandboxChallenges.find((c) => c.id === mode);

  const activeCode = activeChallenge
    ? challengeBuffers[activeChallenge.id] ?? activeChallenge.starter
    : playgroundCode;

  const handleCodeChange = (next: PlaygroundStarter) => {
    if (activeChallenge) {
      setChallengeBuffers((prev) => ({ ...prev, [activeChallenge.id]: next }));
    } else {
      setPlaygroundCode(next);
    }
  };

  const handleReset = () => {
    if (activeChallenge) {
      setChallengeBuffers((prev) => ({
        ...prev,
        [activeChallenge.id]: { ...activeChallenge.starter },
      }));
    } else {
      setPlaygroundCode(playgroundTemplates.card);
    }
  };

  const handleSave = () => {
    savePlaygroundCode(activeCode);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1500);
  };

  const handleTemplate = (id: string) => {
    const tpl = playgroundTemplates[id];
    if (tpl) {
      setMode('freeplay');
      setPlaygroundCode({ ...tpl });
    }
  };

  const handleLoadReachedLesson = () => {
    setMode('freeplay');
    setPlaygroundCode({ ...labContext.recommendedLessonStarter });
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Starter Templates / Assertion Tasks */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E7E7E7] pb-6 lg:flex-row lg:items-end dark:border-[#262626]">
        <div>
          <p className="font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.playground.reachedContextPrefix}: {labContext.reachedLanguage.name} ·{' '}
            {t.lab.reachedChapterPrefix} {labContext.reachedChapter.number} —{' '}
            {labContext.reachedLesson.title[lang]}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-white">
            {t.playground.title}
          </h1>
          <p className="mt-1 text-sm text-[#777777] dark:text-[#A3A3A3]">{t.playground.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleLoadReachedLesson}
            className="inline-flex items-center gap-1.5 rounded border border-[#111111] bg-[#111111] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:border-white dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <BookOpen className="h-3 w-3" aria-hidden="true" />
            <span>{t.playground.loadReachedLessonBtn}</span>
          </motion.button>

          {t.playground.templates.map((tpl) => {
            const isRecommended = tpl.id === labContext.recommendedTemplateId;
            return (
              <motion.button
                key={tpl.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleTemplate(tpl.id)}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isRecommended
                    ? 'border-[#111111] bg-[#F5F5F5] text-[#111111] hover:bg-[#E7E7E7] dark:border-white dark:bg-[#262626] dark:text-white'
                    : 'border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:bg-[#262626]'
                }`}
              >
                {isRecommended && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                <span>{tpl.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Mode Switcher: Freeplay vs Assertion Challenges + Scope Toggle */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('freeplay')}
            className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === 'freeplay'
                ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'تجربة حرة' : 'Freeplay Sandbox'}
          </button>

          {organizedSandbox.visible.map(({ challenge: ch, tier }) => {
            const active = mode === ch.id;
            const done = completedSandboxTasks.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setMode(ch.id)}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                    : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#262626] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white'
                }`}
              >
                {done && <Check className="h-3 w-3" aria-hidden="true" />}
                <span>{ch.title[lang]}</span>
                {(tier === 'exact-lesson' || tier === 'current-chapter') && (
                  <span className="font-mono text-[10px] opacity-75">
                    ·{' '}
                    {tier === 'exact-lesson'
                      ? t.lab.fitExactLessonBadge
                      : t.lab.fitCurrentChapterBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded border border-[#E7E7E7] bg-white p-0.5 dark:border-[#333333] dark:bg-[#141414]">
          {(
            [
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
      </div>

      {activeChallenge && (
        <div className="mt-4 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-4 dark:border-[#262626] dark:bg-[#191919]">
          <p className="text-sm font-semibold text-[#111111] dark:text-white">
            {activeChallenge.title[lang]}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#A3A3A3]">
            {activeChallenge.goalBrief[lang]}
          </p>
        </div>
      )}

      <div className="mt-5">
        <InteractiveSandboxStudio
          code={activeCode}
          onCodeChange={handleCodeChange}
          onReset={handleReset}
          challenge={activeChallenge}
          isCompleted={
            activeChallenge ? completedSandboxTasks.includes(activeChallenge.id) : false
          }
          onPassed={markSandboxTaskCompleted}
          enablePersistenceKey="codepath_playground_virtual_store"
          extraEditorActions={
            !activeChallenge ? (
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded border border-[#333333] px-2.5 py-1 text-xs text-[#E7E7E7] hover:bg-[#262626]"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={savedNotice ? 'saved' : 'save'}
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1"
                  >
                    {savedNotice ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Save className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{savedNotice ? t.playground.saved : t.playground.saveCode}</span>
                  </motion.span>
                </AnimatePresence>
              </button>
            ) : undefined
          }
        />
      </div>
    </div>
  );
}

