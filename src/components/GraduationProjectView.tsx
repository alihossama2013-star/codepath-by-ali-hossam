import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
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
import { chapters, languages } from '../data/curriculum';
import { extractHtmlTitle } from '../data/exerciseTasks';
import {
  getGraduationProjectById,
  graduationProjects,
} from '../data/graduationProjects';
import { PlaygroundStarter } from '../data/types';
import { buildSimulatorSrcDoc } from '../utils/simulatorRunner';
import { EASE_SETTLE, MilestoneCelebration, SPRING_SNAPPY } from './MotionPrimitives';

type WorkspaceMode = 'code' | 'preview' | 'split';
type CodeLangTab = 'html' | 'css' | 'js';

function draftStorageKey(projectId: string): string {
  return `codepath_grad_draft_${projectId}`;
}

function loadProjectDraft(projectId: string, fallback: PlaygroundStarter): PlaygroundStarter {
  if (typeof window === 'undefined') return { ...fallback };
  try {
    const raw = localStorage.getItem(draftStorageKey(projectId));
    if (!raw) return { ...fallback };
    const parsed = JSON.parse(raw) as Partial<PlaygroundStarter>;
    if (
      parsed &&
      typeof parsed.html === 'string' &&
      typeof parsed.css === 'string' &&
      typeof parsed.js === 'string'
    ) {
      return { html: parsed.html, css: parsed.css, js: parsed.js };
    }
  } catch {
    // Ignore storage read errors
  }
  return { ...fallback };
}

export function GraduationProjectView() {
  const {
    t,
    lang,
    activeProjectId,
    completedProjects,
    markProjectComplete,
    openLanguage,
    openTrackMastery,
    isTrackExamPassed,
    isLanguageUnlocked,
    setView,
    loadStarterInPlayground,
    notifyCloudDirty,
  } = useApp();

  const simId = useId();
  const project = useMemo(
    () => getGraduationProjectById(activeProjectId) ?? graduationProjects[0],
    [activeProjectId]
  );

  const language = languages.find((l) => l.id === project.languageId) ?? languages[0];
  const langIdx = languages.findIndex((l) => l.id === project.languageId);
  const nextLanguage = langIdx >= 0 && langIdx < languages.length - 1 ? languages[langIdx + 1] : null;
  const langChapters = chapters.filter((c) => c.languageId === project.languageId);
  const isCompleted = completedProjects.includes(project.id);
  const examPassed = isTrackExamPassed(language.id);

  const [code, setCode] = useState<PlaygroundStarter>(() =>
    loadProjectDraft(project.id, project.starter)
  );
  const [mode, setMode] = useState<WorkspaceMode>('split');
  const [codeTab, setCodeTab] = useState<CodeLangTab>(project.defaultTab);
  const [previewNonce, setPreviewNonce] = useState(1);
  const [logs, setLogs] = useState<string[]>([]);
  const [checkMap, setCheckMap] = useState<Record<string, boolean> | null>(null);
  const [celebrationNonce, setCelebrationNonce] = useState(0);
  const activeTokenRef = useRef(1);

  useEffect(() => {
    setCode(loadProjectDraft(project.id, project.starter));
    setCodeTab(project.defaultTab);
    setCheckMap(null);
    setLogs([]);
    setPreviewNonce((n) => n + 1);
  }, [project.id, project.defaultTab, project.starter]);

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

  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const thirdTabLabel = useMemo(() => {
    if (project.simLanguage === 'tsx') return 'App.tsx';
    if (project.simLanguage === 'typescript') return 'server.ts';
    if (project.simLanguage === 'sql') return 'query.sql';
    return t.playground.tabJs;
  }, [project.simLanguage, t.playground.tabJs]);

  const liveTitle = useMemo(() => {
    if (project.simLanguage === 'html') {
      return extractHtmlTitle(code.html) || t.lesson.untitledPage;
    }
    if (project.simLanguage === 'css') return 'styles.css';
    if (project.simLanguage === 'tsx') return 'App.tsx';
    if (project.simLanguage === 'typescript') return 'server.ts';
    return 'app.js';
  }, [code.html, project.simLanguage, t.lesson.untitledPage]);

  const isTableIncluded = project.languageId === 'html';

  const srcDoc = useMemo(() => {
    void previewNonce;
    const primaryCode =
      project.simLanguage === 'html'
        ? code.html
        : project.simLanguage === 'css'
          ? code.css
          : code.js;

    return buildSimulatorSrcDoc({
      language: project.simLanguage,
      code: primaryCode,
      starterBundle: code,
      simId,
      token: previewNonce,
      headInfoLabel: t.simulator.headInfoLabel,
      isTableLesson: isTableIncluded,
    });
  }, [code, isTableIncluded, previewNonce, project.simLanguage, simId, t.simulator.headInfoLabel]);

  const showConsole =
    logs.length > 0 ||
    project.simLanguage === 'javascript' ||
    project.simLanguage === 'tsx' ||
    project.simLanguage === 'typescript' ||
    project.simLanguage === 'sql';

  const passedCount = useMemo(() => {
    if (!checkMap) return isCompleted ? project.requirements.length : 0;
    return project.requirements.filter((r) => checkMap[r.id]).length;
  }, [checkMap, isCompleted, project.requirements]);

  const allVerifiedPassed = useMemo(() => {
    if (!checkMap) return false;
    return project.requirements.every((r) => checkMap[r.id]);
  }, [checkMap, project.requirements]);

  const handleVerifyProject = () => {
    setLogs([]);
    setPreviewNonce((n) => n + 1);
    const nextMap: Record<string, boolean> = {};
    let passedAll = true;
    for (const req of project.requirements) {
      const ok = req.check(code);
      nextMap[req.id] = ok;
      if (!ok) passedAll = false;
    }
    setCheckMap(nextMap);
    if (passedAll) {
      markProjectComplete(project.id);
      setCelebrationNonce((n) => n + 1);
    }
  };

  const handleReset = () => {
    const fresh = { ...project.starter };
    setCode(fresh);
    setCheckMap(null);
    setLogs([]);
    setPreviewNonce((n) => n + 1);
    try {
      localStorage.removeItem(draftStorageKey(project.id));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Back Navigation */}
      <div className="border-b border-[#E7E7E7] pb-6 dark:border-[#262626]">
        <button
          type="button"
          onClick={() => openLanguage(project.languageId)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-white"
        >
          <BackArrow className="h-4 w-4" aria-hidden="true" />
          <span>
            {t.graduation.backToChapters} · {language.title[lang]}
          </span>
        </button>

        <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
              <span className="font-semibold text-[#111111] dark:text-white">
                {t.graduation.kicker}
              </span>
              <span aria-hidden="true">·</span>
              <span>{language.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {langChapters.length} {t.graduation.coversChaptersLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {project.estimatedMinutes} {t.roadmap.minutes}
              </span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#111111] dark:text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.roadmap.graduationCompletedLabel}</span>
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-white">
              {project.title[lang]}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#555555] sm:text-base dark:text-[#A3A3A3]">
              {project.brief[lang]}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded border border-[#E7E7E7] bg-[#F5F5F5] px-4 py-3 dark:border-[#262626] dark:bg-[#191919]">
            <Award className="h-5 w-5 text-[#111111] dark:text-white" aria-hidden="true" />
            <div>
              <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                {t.graduation.coversChaptersLabel}
              </p>
              <p className="font-mono text-sm font-bold text-[#111111] tabular-nums dark:text-white">
                {passedCount} / {project.requirements.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter-by-Chapter Capstone Rubric */}
      <section className="mt-8 rounded border border-[#E7E7E7] bg-white p-6 dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-col justify-between gap-2 border-b border-[#E7E7E7] pb-4 sm:flex-row sm:items-end dark:border-[#262626]">
          <div>
            <h2 className="text-lg font-semibold text-[#111111] dark:text-white">
              {t.graduation.rubricTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
              {t.graduation.rubricSubtitle}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {project.requirements.map((req) => {
            const evaluated = checkMap !== null;
            const ok = evaluated ? Boolean(checkMap[req.id]) : isCompleted;

            return (
              <div
                key={req.id}
                className={`flex items-start gap-3 rounded border p-4 transition-colors ${
                  ok
                    ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#141414]'
                    : 'border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#161616]'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-[11px] tabular-nums ${
                    ok
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] text-[#777777] dark:border-[#333333] dark:text-[#A3A3A3]'
                  }`}
                >
                  {ok ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : evaluated ? (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    req.chapterNumber
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#111111] dark:text-white">
                      {t.graduation.chapterPrefix} {req.chapterNumber}: {req.chapterTitle[lang]}
                    </span>
                    <span className="font-medium text-[#777777] dark:text-[#A3A3A3]">
                      {ok
                        ? t.graduation.statusPassed
                        : evaluated
                          ? t.graduation.statusNeedsWork
                          : t.graduation.statusPending}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#333333] dark:text-[#D4D4D4]">
                    {req.requirement[lang]}
                  </p>
                  {evaluated && !ok && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
                      <span className="font-semibold text-[#111111] dark:text-white">
                        {t.graduation.hintPrefix}:{' '}
                      </span>
                      {req.hint[lang]}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Capstone Workspace */}
      <div className="mt-8 overflow-hidden rounded border border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919]">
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
                      layoutId={`grad-mode-${project.id}`}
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
              <span>{t.graduation.resetStarterBtn}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleVerifyProject}
              className="inline-flex items-center gap-1.5 rounded bg-[#111111] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>{t.graduation.verifyProjectBtn}</span>
            </motion.button>
          </div>
        </div>

        {/* Editor & Live Preview Split */}
        <div
          className={`grid grid-cols-1 ${
            mode === 'split'
              ? 'md:grid-cols-2 md:divide-x md:divide-[#E7E7E7] md:dark:divide-[#262626]'
              : ''
          }`}
        >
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
                            layoutId={`grad-codetab-${project.id}`}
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
                  onClick={() => loadStarterInPlayground(code)}
                  className="text-xs text-[#A3A3A3] hover:text-white"
                >
                  {t.graduation.openInPlaygroundBtn}
                </button>
              </div>

              <textarea
                value={code[codeTab]}
                onChange={(e) => {
                  const val = e.target.value;
                  const targetProjectId = project.id;
                  setCode((prev) => {
                    const next = { ...prev, [codeTab]: val };
                    try {
                      localStorage.setItem(draftStorageKey(targetProjectId), JSON.stringify(next));
                      notifyCloudDirty();
                    } catch {
                      // Ignore storage quota errors
                    }
                    return next;
                  });
                }}
                spellCheck={false}
                aria-label={codeTab === 'js' ? thirdTabLabel : codeTab}
                className="code-ltr min-h-[420px] w-full flex-1 resize-y bg-[#111111] p-4 font-mono text-[13px] leading-6 text-[#F5F5F5] placeholder:text-[#666666] focus:outline-none"
              />
            </div>
          )}

          {(mode === 'preview' || mode === 'split') && (
            <div className="flex flex-col bg-white dark:bg-[#111111]">
              <div className="flex items-center justify-between border-b border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                    {t.lesson.browserTabLabel}:
                  </span>
                  <div className="flex max-w-[240px] items-center gap-1.5 rounded-t border border-[#E7E7E7] bg-white px-3 py-1 text-xs font-medium text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white">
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

              <iframe
                key={`${simId}-${previewNonce}`}
                title={`Graduation Preview — ${liveTitle}`}
                sandbox="allow-scripts"
                srcDoc={srcDoc}
                className="min-h-[340px] w-full flex-1 bg-white"
              />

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

      {/* Verification Outcome & Next Language CTA */}
      <AnimatePresence mode="wait">
        {(checkMap !== null || isCompleted) && (
          <motion.div
            key={`grad-outcome-${celebrationNonce}-${allVerifiedPassed}-${isCompleted}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: EASE_SETTLE }}
            className="mt-6 space-y-4"
          >
            {allVerifiedPassed && (
              <MilestoneCelebration
                active
                triggerKey={`grad-pass-${project.id}-${celebrationNonce}`}
                title={t.graduation.passedTitle}
                subtitle={t.graduation.passedDesc}
              />
            )}

            <div
              className={`flex flex-col justify-between gap-4 rounded border p-5 sm:flex-row sm:items-center ${
                allVerifiedPassed || isCompleted
                  ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#191919]'
                  : 'border-[#E7E7E7] bg-white dark:border-[#333333] dark:bg-[#191919]'
              }`}
            >
              <div>
                <h3 className="text-sm font-semibold text-[#111111] dark:text-white">
                  {allVerifiedPassed || isCompleted
                    ? t.graduation.passedTitle
                    : t.graduation.failedTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555555] dark:text-[#A3A3A3]">
                  {allVerifiedPassed || isCompleted
                    ? t.graduation.passedDesc
                    : t.graduation.failedDesc}
                </p>
              </div>

              {(allVerifiedPassed || isCompleted) && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (!examPassed) {
                      openTrackMastery(language.id, 'exam');
                    } else if (nextLanguage && isLanguageUnlocked(nextLanguage.id)) {
                      openLanguage(nextLanguage.id);
                    } else {
                      setView('dashboard');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded bg-[#111111] px-5 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                >
                  <span>
                    {!examPassed
                      ? t.trackMastery.proceedToExamBtn
                      : nextLanguage && isLanguageUnlocked(nextLanguage.id)
                        ? `${t.graduation.nextTrackBtn}: ${nextLanguage.title[lang]}`
                        : t.graduation.allTracksGraduatedBtn}
                  </span>
                  <ForwardArrow className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
