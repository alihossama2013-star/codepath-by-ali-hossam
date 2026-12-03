import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Columns2,
  Globe,
  Play,
  RefreshCw,
  RotateCcw,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { lessons } from '../data/curriculum';
import {
  ExerciseValidationResult,
  extractHtmlTitle,
  getExerciseStarter,
  validateExercise,
} from '../data/exerciseTasks';
import { Lesson, LessonExercise, PlaygroundStarter, SimulatorLanguage } from '../data/types';
import { buildSimulatorSrcDoc } from '../utils/simulatorRunner';
import { CodeCoachPanel } from './CodeCoachPanel';
import { EASE_SETTLE, MilestoneCelebration, SPRING_SNAPPY } from './MotionPrimitives';
import {
  getViewportWidthStyle,
  ViewportA11yControls,
  ViewportPreset,
} from './ViewportA11yControls';

type WorkspaceMode = 'code' | 'preview' | 'split';
type CodeLangTab = 'html' | 'css' | 'js';

interface LessonExerciseWorkspaceProps {
  lesson: Lesson;
  isPassed: boolean;
  onExercisePassed: () => void;
  onProceedToAssessment: () => void;
}

function getDefaultCodeTab(lesson: Lesson, ex: LessonExercise | null): CodeLangTab {
  if (ex) return ex.defaultTab;
  if (lesson.languageId === 'css') return 'css';
  if (
    lesson.languageId === 'javascript' ||
    lesson.languageId === 'react' ||
    lesson.languageId === 'backend'
  ) {
    return 'js';
  }
  return 'html';
}

function getInitialBuffers(lesson: Lesson): PlaygroundStarter[] {
  if (lesson.exercises && lesson.exercises.length > 0) {
    return lesson.exercises.map((ex) => ({ ...ex.starter }));
  }
  return [getExerciseStarter(lesson)];
}

export function LessonExerciseWorkspace({
  lesson,
  isPassed,
  onExercisePassed,
  onProceedToAssessment,
}: LessonExerciseWorkspaceProps) {
  const {
    t,
    lang,
    loadStarterInPlayground,
    markSubExercisePassed,
    isSubExercisePassed,
  } = useApp();

  const simId = useId();
  const hasDualExercises = Boolean(lesson.exercises && lesson.exercises.length >= 2);
  const exercisesList = lesson.exercises ?? [];

  const [activeExIndex, setActiveExIndex] = useState(0);
  const [mode, setMode] = useState<WorkspaceMode>('code');
  const [buffers, setBuffers] = useState<PlaygroundStarter[]>(() => getInitialBuffers(lesson));
  const [results, setResults] = useState<(ExerciseValidationResult | null)[]>(() =>
    exercisesList.length > 0 ? exercisesList.map(() => null) : [null]
  );
  const [codeTab, setCodeTab] = useState<CodeLangTab>(() =>
    getDefaultCodeTab(lesson, exercisesList[0] ?? null)
  );
  const [previewNonce, setPreviewNonce] = useState(1);
  const [logs, setLogs] = useState<string[]>([]);
  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('desktop');
  const [customWidth, setCustomWidth] = useState<number>(640);
  const activeTokenRef = useRef(1);

  useEffect(() => {
    const initialList = lesson.exercises ?? [];
    setActiveExIndex(0);
    setBuffers(getInitialBuffers(lesson));
    setResults(initialList.length > 0 ? initialList.map(() => null) : [null]);
    setCodeTab(getDefaultCodeTab(lesson, initialList[0] ?? null));
    setMode('code');
    setLogs([]);
    setPreviewNonce((n) => n + 1);
  }, [lesson.id]);

  const activeExercise = exercisesList[activeExIndex] ?? null;
  const activeCode = buffers[activeExIndex] ?? getExerciseStarter(lesson, activeExIndex);
  const activeResult = results[activeExIndex] ?? null;

  activeTokenRef.current = previewNonce;

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.data &&
        event.data.source === 'codepath-simulator' &&
        event.data.simId === simId &&
        event.data.token === activeTokenRef.current
      ) {
        setLogs((prev) => [...prev, String(event.data.message)]);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [simId]);

  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const simLanguage: SimulatorLanguage = useMemo(() => {
    if (activeExercise) return activeExercise.language;
    if (lesson.languageId === 'css') return 'css';
    if (lesson.languageId === 'javascript') return 'javascript';
    if (lesson.languageId === 'react') return 'tsx';
    if (lesson.languageId === 'backend') return 'typescript';
    return 'html';
  }, [activeExercise, lesson.languageId]);

  const thirdTabLabel = useMemo(() => {
    if (simLanguage === 'tsx') return 'App.tsx';
    if (simLanguage === 'sql') return 'query.sql';
    if (simLanguage === 'typescript') return 'server.ts';
    return t.playground.tabJs;
  }, [simLanguage, t.playground.tabJs]);

  const liveTitle = useMemo(() => {
    if (simLanguage === 'html') {
      return extractHtmlTitle(activeCode.html) || t.lesson.untitledPage;
    }
    if (simLanguage === 'css') return 'styles.css';
    if (simLanguage === 'tsx') return 'App.tsx';
    if (simLanguage === 'sql') return 'query.sql';
    if (simLanguage === 'typescript') return 'server.ts';
    return 'app.js';
  }, [activeCode.html, simLanguage, t.lesson.untitledPage]);

  const isTableLesson =
    lesson.chapterId === 'html-ch-08' ||
    Boolean(lesson.reviewedLessonIds?.some((id) => id.startsWith('html-08-')));

  const srcDoc = useMemo(() => {
    void previewNonce;
    const primaryCode =
      simLanguage === 'html'
        ? activeCode.html
        : simLanguage === 'css'
          ? activeCode.css
          : activeCode.js;

    return buildSimulatorSrcDoc({
      language: simLanguage,
      code: primaryCode,
      starterBundle: activeCode,
      simId,
      token: previewNonce,
      headInfoLabel: t.simulator.headInfoLabel,
      isTableLesson,
    });
  }, [activeCode, isTableLesson, previewNonce, simId, simLanguage, t.simulator.headInfoLabel]);

  const showConsole =
    logs.length > 0 ||
    simLanguage === 'javascript' ||
    simLanguage === 'tsx' ||
    simLanguage === 'typescript' ||
    simLanguage === 'sql';

  const switchExerciseStep = (nextIdx: number) => {
    setActiveExIndex(nextIdx);
    const nextEx = exercisesList[nextIdx] ?? null;
    setCodeTab(getDefaultCodeTab(lesson, nextEx));
    setLogs([]);
    setPreviewNonce((n) => n + 1);
  };

  const handleVerify = () => {
    setLogs([]);
    setPreviewNonce((n) => n + 1);

    if (activeExercise) {
      const res = activeExercise.validate(activeCode, lang);
      const failed = res.checks.filter((c) => !c.ok);
      const formatted: ExerciseValidationResult = {
        passed: res.passed,
        checks: res.checks,
        feedback: res.passed
          ? lang === 'ar'
            ? 'تم التحقق من إنجاز هذه المهمة بنجاح.'
            : 'Task verified successfully.'
          : lang === 'ar'
            ? `المهمة غير مكتملة بعد: ${failed[0]?.label}. عدّل الكود ثم اضغط تحقق مرة أخرى.`
            : `Task not complete yet: ${failed[0]?.label}. Fix your code and run Verify again.`,
      };
      setResults((prev) => {
        const next = [...prev];
        next[activeExIndex] = formatted;
        return next;
      });
      if (formatted.passed) {
        if (hasDualExercises) {
          const stepNum = (activeExIndex + 1) as 1 | 2;
          markSubExercisePassed(lesson.id, stepNum);
          const otherStep = stepNum === 1 ? 2 : 1;
          if (isSubExercisePassed(lesson.id, otherStep)) {
            onExercisePassed();
          }
        } else {
          onExercisePassed();
        }
      }
      return;
    }

    const checkResult = validateExercise(lesson, activeCode, lang, lessons);
    setResults((prev) => {
      const next = [...prev];
      next[activeExIndex] = checkResult;
      return next;
    });
    if (checkResult.passed) {
      onExercisePassed();
    }
  };

  const handleReset = () => {
    const starter = getExerciseStarter(lesson, activeExIndex);
    setBuffers((prev) => {
      const next = [...prev];
      next[activeExIndex] = starter;
      return next;
    });
    setResults((prev) => {
      const next = [...prev];
      next[activeExIndex] = null;
      return next;
    });
    setLogs([]);
    setPreviewNonce((n) => n + 1);
  };

  const step1Passed = isSubExercisePassed(lesson.id, 1);
  const step2Passed = isSubExercisePassed(lesson.id, 2);
  const activeStepPassed = hasDualExercises
    ? isSubExercisePassed(lesson.id, (activeExIndex + 1) as 1 | 2)
    : isPassed;
  const bothTasksPassed = hasDualExercises ? (isPassed || (step1Passed && step2Passed)) : isPassed;

  return (
    <div className="space-y-6">
      {/* Dual-Task Switcher (for CSS, JS, React, and Backend tracks + their reviews) */}
      {hasDualExercises && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {exercisesList.slice(0, 2).map((ex, idx) => {
              const isSelected = activeExIndex === idx;
              const exDone = isSubExercisePassed(lesson.id, (idx + 1) as 1 | 2);
              const badgeLabel =
                ex.kind === 'isolated' ? t.lesson.taskIsolatedBadge : t.lesson.taskIntegratedBadge;

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => switchExerciseStep(idx)}
                  className={`flex flex-col justify-between rounded border p-4 text-start transition-colors ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] bg-white text-[#111111] hover:bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#191919] dark:text-white dark:hover:bg-[#222222]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase ${
                        isSelected
                          ? 'text-[#D4D4D4] dark:text-[#555555]'
                          : 'text-[#777777] dark:text-[#A3A3A3]'
                      }`}
                    >
                      {idx === 0 ? t.lesson.task1TabLabel : t.lesson.task2TabLabel}
                    </span>
                    {exDone && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                          isSelected
                            ? 'text-white dark:text-[#111111]'
                            : 'text-[#111111] dark:text-white'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold">{ex.title[lang]}</p>
                  <span
                    className={`mt-1 text-[11px] ${
                      isSelected
                        ? 'text-[#CCCCCC] dark:text-[#555555]'
                        : 'text-[#777777] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {badgeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {!bothTasksPassed && (
            <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
              {t.lesson.dualTasksProgressHint}
            </p>
          )}
        </div>
      )}

      {/* Task Brief */}
      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 sm:p-6 dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#111111] dark:text-white">
            {activeExercise ? activeExercise.title[lang] : t.lesson.challengeTitle}
          </h2>
          {activeStepPassed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] dark:text-white">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lesson.taskPassedTitle}</span>
            </span>
          )}
        </div>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#333333] dark:text-[#D4D4D4]">
          {activeExercise ? activeExercise.prompt[lang] : lesson.challenge[lang]}
        </p>
      </div>

      {/* Workspace Mode Tabs: Code Editor | Web Preview | Split View */}
      <div className="overflow-hidden rounded border border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E7E7] bg-[#F5F5F5] px-4 py-2.5 dark:border-[#262626] dark:bg-[#141414]">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'code', label: t.lesson.exerciseEditorTab, Icon: Code2, responsive: '' },
                { id: 'preview', label: t.lesson.exerciseWebPreviewTab, Icon: Globe, responsive: '' },
                {
                  id: 'split',
                  label: t.lesson.exerciseSplitTab,
                  Icon: Columns2,
                  responsive: 'hidden md:inline-flex',
                },
              ] as const
            ).map(({ id, label, Icon, responsive }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    if (id !== 'code') {
                      setLogs([]);
                      setPreviewNonce((n) => n + 1);
                    }
                    setMode(id);
                  }}
                  className={`relative inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${responsive} ${
                    active
                      ? 'text-white dark:text-[#111111]'
                      : 'text-[#555555] hover:bg-[#EAEAEA] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:bg-[#222222] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`exercise-mode-${lesson.id}`}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded bg-[#111111] dark:bg-white"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#191919] dark:text-white dark:hover:bg-[#262626]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{t.lesson.resetStarterBtn}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleVerify}
              className="inline-flex items-center gap-1.5 rounded bg-[#111111] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>{t.lesson.verifyTaskBtn}</span>
            </motion.button>
          </div>
        </div>

        {/* Workspace Content */}
        <div
          className={`grid grid-cols-1 ${
            mode === 'split'
              ? 'md:grid-cols-2 md:divide-x md:divide-[#E7E7E7] md:dark:divide-[#262626]'
              : ''
          }`}
        >
          {/* Code Editor Pane */}
          {(mode === 'code' || mode === 'split') && (
            <div className="flex flex-col bg-[#111111]">
              <div
                className="flex items-center justify-between border-b border-[#262626] bg-[#191919] px-3 py-2"
                dir="ltr"
              >
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'html', label: t.playground.tabHtml },
                      { id: 'css', label: t.playground.tabCss },
                      { id: 'js', label: thirdTabLabel },
                    ] as const
                  ).map((item) => {
                    const active = codeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCodeTab(item.id)}
                        className={`relative rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                          active ? 'text-[#111111]' : 'text-[#A3A3A3] hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={`exercise-codetab-${lesson.id}`}
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded bg-white"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => loadStarterInPlayground(activeCode)}
                  className="text-xs text-[#A3A3A3] hover:text-white"
                >
                  {t.lesson.tryInPlayground}
                </button>
              </div>

              <textarea
                value={activeCode[codeTab]}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setBuffers((prev) => {
                    const next = [...prev];
                    const current = next[activeExIndex] ?? { html: '', css: '', js: '' };
                    next[activeExIndex] = { ...current, [codeTab]: nextVal };
                    return next;
                  });
                }}
                placeholder={
                  lang === 'ar'
                    ? `اكتب كود ${codeTab === 'js' ? thirdTabLabel : codeTab.toUpperCase()} هنا...`
                    : `Write your ${codeTab === 'js' ? thirdTabLabel : codeTab.toUpperCase()} code here...`
                }
                spellCheck={false}
                aria-label={codeTab === 'js' ? thirdTabLabel : codeTab}
                className="code-ltr min-h-[340px] w-full flex-1 resize-y bg-[#111111] p-4 font-mono text-[13px] leading-6 text-[#F5F5F5] placeholder:text-[#666666] focus:outline-none"
              />
            </div>
          )}

          {/* Direct Web / Runtime Preview Tab Pane */}
          {(mode === 'preview' || mode === 'split') && (
            <div className="flex flex-col bg-white dark:bg-[#111111]">
              {/* Browser Tab Chrome showing active file or <title> */}
              <div className="flex items-center justify-between border-b border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                    {t.lesson.browserTabLabel}:
                  </span>
                  <div className="flex max-w-[260px] items-center gap-1.5 rounded-t border border-[#E7E7E7] bg-white px-3 py-1 text-xs font-medium text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white">
                    <Globe className="h-3 w-3 shrink-0 text-[#777777]" aria-hidden="true" />
                    <span className="truncate" dir="ltr">
                      {liveTitle}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLogs([]);
                    setPreviewNonce((n) => n + 1);
                  }}
                  aria-label={t.lesson.refreshPreviewBtn}
                  className="inline-flex items-center gap-1 rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:bg-[#222222]"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.lesson.refreshPreviewBtn}</span>
                </button>
              </div>

              <ViewportA11yControls
                preset={viewportPreset}
                onPresetChange={setViewportPreset}
                customWidth={customWidth}
                onCustomWidthChange={setCustomWidth}
                code={activeCode}
                showViewportBar={simLanguage === 'html' || simLanguage === 'css'}
              />

              <div className="flex justify-center overflow-x-auto bg-[#FAFAFA] p-1.5 dark:bg-[#141414]">
                <div
                  style={{
                    width:
                      simLanguage === 'html' || simLanguage === 'css'
                        ? getViewportWidthStyle(viewportPreset, customWidth)
                        : '100%',
                    maxWidth: '100%',
                  }}
                  className="overflow-hidden border border-[#E7E7E7] bg-white transition-[width] duration-200 dark:border-[#333333]"
                >
                  <iframe
                    key={`${simId}-${activeExIndex}-${previewNonce}`}
                    title={`Exercise Runtime Preview — ${liveTitle}`}
                    sandbox="allow-scripts"
                    srcDoc={srcDoc}
                    className="min-h-[280px] w-full flex-1 bg-white"
                  />
                </div>
              </div>

              {/* Runtime Console Output for JS / TSX / API / SQL */}
              {showConsole && (
                <div className="border-t border-[#E7E7E7] bg-[#111111] dark:border-[#262626]">
                  <div className="flex items-center justify-between border-b border-[#262626] bg-[#191919] px-3.5 py-1.5 text-[11px] text-[#A3A3A3]">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Terminal className="h-3 w-3" aria-hidden="true" />
                      <span>{t.simulator.consoleTitle}</span>
                    </span>
                    {logs.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setLogs([])}
                        className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] hover:text-white"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>{t.simulator.clearConsole}</span>
                      </button>
                    )}
                  </div>
                  <div className="code-ltr max-h-28 overflow-y-auto px-3.5 py-2 font-mono text-xs text-[#E7E7E7]">
                    {logs.length === 0 ? (
                      <span className="text-[#777777]">—</span>
                    ) : (
                      logs.map((line, i) => (
                        <div key={`${i}-${line}`} className="border-b border-[#1E1E1E] py-0.5 last:border-b-0">
                          {line}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Verification Checklist & Gate to Next Task / Assessment */}
      <AnimatePresence mode="wait">
        {activeResult && (
          <motion.div
            key={`result-${activeExIndex}-${activeResult.passed}-${previewNonce}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: EASE_SETTLE }}
            className="space-y-4"
          >
            {activeResult.passed && (
              <MilestoneCelebration
                active={activeResult.passed}
                triggerKey={`ex-pass-${lesson.id}-${activeExIndex}-${previewNonce}`}
                title={bothTasksPassed ? t.lesson.exercisePassedBothLabel : t.lesson.taskPassedTitle}
                subtitle={activeResult.feedback}
              />
            )}

            <div
              className={`rounded border p-5 ${
                activeResult.passed
                  ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#191919]'
                  : 'border-[#E7E7E7] bg-white dark:border-[#333333] dark:bg-[#191919]'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-semibold text-[#111111] dark:text-white">
                    {activeResult.passed ? t.lesson.taskPassedTitle : t.lesson.taskFailedTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#A3A3A3]">
                    {activeResult.feedback}
                  </p>
                </div>

                {activeResult.passed && hasDualExercises && activeExIndex === 0 && !step2Passed && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => switchExerciseStep(1)}
                    className="inline-flex h-9 shrink-0 items-center gap-2 rounded bg-[#111111] px-4 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                  >
                    <span>{t.lesson.nextTaskBtn}</span>
                    <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.button>
                )}

                {activeResult.passed && bothTasksPassed && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={onProceedToAssessment}
                    className="inline-flex h-9 shrink-0 items-center gap-2 rounded bg-[#111111] px-4 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                  >
                    <span>{t.lesson.proceedToAssessmentBtn}</span>
                    <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.button>
                )}
              </div>

              <ul className="mt-4 space-y-2 border-t border-[#E7E7E7] pt-4 dark:border-[#262626]">
                {activeResult.checks.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: lang === 'ar' ? 8 : -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045, duration: 0.2, ease: EASE_SETTLE }}
                    className="flex items-start gap-2.5 text-xs"
                  >
                    {item.ok ? (
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111] dark:text-white"
                        aria-hidden="true"
                      />
                    ) : (
                      <X
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#777777] dark:text-[#A3A3A3]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        item.ok
                          ? 'font-medium text-[#111111] dark:text-white'
                          : 'text-[#777777] dark:text-[#A3A3A3]'
                      }
                    >
                      {item.label}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* If already passed on a previous visit, allow quick jump to Assessment */}
      {!activeResult && bothTasksPassed && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_SNAPPY}
          className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#111111] bg-[#F5F5F5] p-4 dark:border-white dark:bg-[#191919]"
        >
          <span className="text-xs font-medium text-[#111111] dark:text-white">
            {hasDualExercises ? t.lesson.exercisePassedBothLabel : t.lesson.taskPassedTitle}
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onProceedToAssessment}
            className="inline-flex h-9 items-center gap-2 rounded bg-[#111111] px-4 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <span>{t.lesson.proceedToAssessmentBtn}</span>
            <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>
        </motion.div>
      )}

      {/* Progressive Code Coach */}
      <CodeCoachPanel
        code={activeCode}
        checks={activeResult?.checks}
        consoleLogs={logs}
        focusArea={simLanguage}
        resetKey={`${lesson.id}-${activeExIndex}`}
      />
    </div>
  );
}
