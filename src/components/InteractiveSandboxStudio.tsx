import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Play, RefreshCw, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { SandboxChallengeSpec } from '../data/practiceLabData';
import { CodeQuizCheck, PlaygroundStarter } from '../data/types';
import {
  buildHtmlCssJsSandboxDoc,
  buildSimulatorSrcDoc,
  DevToolsDomSnapshot,
  DevToolsNetworkLog,
  NetworkThrottleConfig,
} from '../utils/simulatorRunner';
import { CodeCoachPanel } from './CodeCoachPanel';
import { EASE_SETTLE, MilestoneCelebration, SPRING_SNAPPY } from './MotionPrimitives';
import { SimulatedDevTools } from './SimulatedDevTools';
import {
  getViewportWidthStyle,
  ViewportA11yControls,
  ViewportPreset,
} from './ViewportA11yControls';

type EditorTab = 'html' | 'css' | 'js';

interface InteractiveSandboxStudioProps {
  code: PlaygroundStarter;
  onCodeChange: (next: PlaygroundStarter) => void;
  onReset: () => void;
  challenge?: SandboxChallengeSpec;
  defaultTab?: EditorTab;
  isCompleted?: boolean;
  onPassed?: (challengeId: string) => void;
  extraEditorActions?: React.ReactNode;
  enablePersistenceKey?: string;
}

export function InteractiveSandboxStudio({
  code,
  onCodeChange,
  onReset,
  challenge,
  defaultTab,
  isCompleted = false,
  onPassed,
  extraEditorActions,
  enablePersistenceKey,
}: InteractiveSandboxStudioProps) {
  const { t, lang } = useApp();
  const simId = useId();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const activeTokenRef = useRef(1);

  const [activeTab, setActiveTab] = useState<EditorTab>(
    defaultTab ?? challenge?.focusArea ?? 'html'
  );
  const [runNonce, setRunNonce] = useState(1);
  const [logs, setLogs] = useState<string[]>([]);
  const [domSnapshot, setDomSnapshot] = useState<DevToolsDomSnapshot | null>(null);
  const [storageMap, setStorageMap] = useState<Record<string, string>>(() => {
    if (!enablePersistenceKey) return {};
    try {
      const raw = localStorage.getItem(enablePersistenceKey);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [networkConfig, setNetworkConfig] = useState<NetworkThrottleConfig>({
    latencyMs: 0,
    failureMode: 'none',
  });
  const [networkLogs, setNetworkLogs] = useState<DevToolsNetworkLog[]>([]);
  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('desktop');
  const [customWidth, setCustomWidth] = useState<number>(640);
  const [validationResult, setValidationResult] = useState<{
    passed: boolean;
    checks: CodeQuizCheck[];
  } | null>(null);

  useEffect(() => {
    setActiveTab(defaultTab ?? challenge?.focusArea ?? 'html');
    setValidationResult(null);
    setLogs([]);
    setNetworkLogs([]);
    setDomSnapshot(null);
    if (!enablePersistenceKey) {
      setStorageMap({});
    } else {
      try {
        const raw = localStorage.getItem(enablePersistenceKey);
        setStorageMap(raw ? (JSON.parse(raw) as Record<string, string>) : {});
      } catch {
        setStorageMap({});
      }
    }
    setRunNonce((n) => n + 1);
  }, [challenge?.id, defaultTab, enablePersistenceKey]);

  activeTokenRef.current = runNonce;

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.simId !== simId || data.token !== activeTokenRef.current) return;
      if (data.source === 'codepath-sandbox') {
        setLogs((prev) => [...prev, String(data.message)]);
      } else if (data.source === 'codepath-devtools') {
        if (data.type === 'dom') {
          setDomSnapshot(data.payload as DevToolsDomSnapshot);
        } else if (data.type === 'storage') {
          const nextStore = (data.payload || {}) as Record<string, string>;
          setStorageMap(nextStore);
          if (enablePersistenceKey) {
            try {
              localStorage.setItem(enablePersistenceKey, JSON.stringify(nextStore));
            } catch {
              // Ignore quota errors
            }
          }
        } else if (data.type === 'network') {
          setNetworkLogs((prev) => [data.payload as DevToolsNetworkLog, ...prev].slice(0, 25));
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [simId, enablePersistenceKey]);

  const runtimeLang = challenge?.runtimeLanguage;
  const isCustomRuntime =
    runtimeLang === 'tsx' || runtimeLang === 'typescript' || runtimeLang === 'sql';

  const srcDoc = useMemo(() => {
    void runNonce;
    if (isCustomRuntime && runtimeLang) {
      return buildSimulatorSrcDoc({
        language: runtimeLang,
        code: code.js || '',
        starterBundle: code,
        simId,
        token: runNonce,
        headInfoLabel: t.simulator.headInfoLabel,
        sourceTag: 'codepath-sandbox',
        networkConfig,
        initialStorage: storageMap,
        enableDevTools: true,
      });
    }
    return buildHtmlCssJsSandboxDoc({
      code,
      simId,
      token: runNonce,
      sourceTag: 'codepath-sandbox',
      networkConfig,
      initialStorage: storageMap,
      enableDevTools: true,
    });
    // Intentionally keep networkConfig & storageMap updates synced without resetting iframe unexpectedly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, simId, runNonce, isCustomRuntime, runtimeLang, t.simulator.headInfoLabel]);

  const handleRun = () => {
    setLogs([]);
    setDomSnapshot(null);
    setRunNonce((n) => n + 1);
  };

  const handleReset = () => {
    setLogs([]);
    setValidationResult(null);
    setNetworkLogs([]);
    setDomSnapshot(null);
    onReset();
    setRunNonce((n) => n + 1);
  };

  const handleVerify = () => {
    handleRun();
    if (!challenge) return;
    const res = challenge.validate(code, lang);
    setValidationResult(res);
    if (res.passed && onPassed) {
      onPassed(challenge.id);
    }
  };

  const handleNetworkConfigChange = (nextCfg: NetworkThrottleConfig) => {
    setNetworkConfig(nextCfg);
    iframeRef.current?.contentWindow?.postMessage(
      { source: 'codepath-devtools-cmd', simId, type: 'set-network', payload: nextCfg },
      '*'
    );
  };

  const handleClearStorage = () => {
    setStorageMap({});
    if (enablePersistenceKey) {
      try {
        localStorage.removeItem(enablePersistenceKey);
      } catch {
        // Ignore
      }
    }
    iframeRef.current?.contentWindow?.postMessage(
      { source: 'codepath-devtools-cmd', simId, type: 'clear-storage' },
      '*'
    );
  };

  const handleProbeFetch = () => {
    iframeRef.current?.contentWindow?.postMessage(
      {
        source: 'codepath-devtools-cmd',
        simId,
        type: 'probe-fetch',
        payload: { url: '/api/courses' },
      },
      '*'
    );
  };

  const viewportWidth = getViewportWidthStyle(viewportPreset, customWidth);

  return (
    <div className="space-y-5">
      {/* Main Split Editor + Responsive Preview */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 3-Tab Editor (Always LTR) */}
        <div className="flex flex-col overflow-hidden rounded border border-[#E7E7E7] bg-[#111111] lg:col-span-6 dark:border-[#262626]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] bg-[#191919] px-3 py-2">
            <div className="flex items-center gap-1" dir="ltr">
              {(
                [
                  { id: 'html', label: t.playground.tabHtml },
                  { id: 'css', label: t.playground.tabCss },
                  {
                    id: 'js',
                    label:
                      runtimeLang === 'tsx'
                        ? 'App.tsx'
                        : runtimeLang === 'typescript'
                          ? 'server.ts'
                          : runtimeLang === 'sql'
                            ? 'query.sql'
                            : t.playground.tabJs,
                  },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                      active ? 'text-[#111111]' : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`studio-tab-${simId}`}
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded bg-white"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {extraEditorActions}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded border border-[#333333] px-2.5 py-1 text-xs text-[#E7E7E7] hover:bg-[#262626]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{t.playground.resetCode}</span>
              </button>
              <button
                type="button"
                onClick={challenge ? handleVerify : handleRun}
                className="inline-flex items-center gap-1 rounded bg-white px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#E7E7E7]"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{challenge ? t.lab.verifySolutionBtn : t.playground.runCode}</span>
              </button>
            </div>
          </div>

          <textarea
            value={code[activeTab]}
            onChange={(e) => onCodeChange({ ...code, [activeTab]: e.target.value })}
            spellCheck={false}
            aria-label={activeTab}
            className="code-ltr min-h-[380px] w-full flex-1 resize-y bg-[#111111] p-4 font-mono text-[13px] leading-6 text-[#F5F5F5] focus:outline-none"
          />
        </div>

        {/* Right: Viewport + A11y + Sandboxed Preview + DevTools */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-col overflow-hidden rounded border border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919]">
            <div className="flex items-center justify-between border-b border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#141414]">
              <span className="text-xs font-medium text-[#555555] dark:text-[#A3A3A3]">
                {t.playground.previewTitle}
              </span>
              <button
                type="button"
                onClick={handleRun}
                className="inline-flex items-center gap-1 rounded border border-[#E7E7E7] bg-white px-2 py-0.5 text-[11px] font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#191919] dark:text-white"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>{t.playground.runCode}</span>
              </button>
            </div>

            <ViewportA11yControls
              preset={viewportPreset}
              onPresetChange={setViewportPreset}
              customWidth={customWidth}
              onCustomWidthChange={setCustomWidth}
              code={code}
              showViewportBar={!isCustomRuntime || runtimeLang === 'tsx'}
            />

            <div className="flex justify-center overflow-x-auto bg-[#FAFAFA] p-2 dark:bg-[#141414]">
              <div
                style={{ width: viewportWidth, maxWidth: '100%' }}
                className="overflow-hidden rounded border border-[#E7E7E7] bg-white transition-[width] duration-200 dark:border-[#333333]"
              >
                <iframe
                  ref={iframeRef}
                  key={runNonce}
                  title="CodePath Live Sandbox Preview"
                  sandbox="allow-scripts"
                  srcDoc={srcDoc}
                  className="min-h-[260px] w-full bg-white"
                />
              </div>
            </div>
          </div>

          <SimulatedDevTools
            logs={logs}
            onClearLogs={() => setLogs([])}
            domSnapshot={domSnapshot}
            storageMap={storageMap}
            onClearStorage={handleClearStorage}
            networkConfig={networkConfig}
            onNetworkConfigChange={handleNetworkConfigChange}
            networkLogs={networkLogs}
            onClearNetworkLogs={() => setNetworkLogs([])}
            onRunTestFetch={handleProbeFetch}
          />
        </div>
      </div>

      {/* Validation Checklist (when challenge present) */}
      {challenge && (
        <AnimatePresence mode="wait">
          {validationResult ? (
            <motion.div
              key={`${challenge.id}-${validationResult.passed}-${runNonce}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="space-y-3"
            >
              {validationResult.passed && (
                <MilestoneCelebration
                  active={validationResult.passed}
                  triggerKey={`lab-pass-${challenge.id}-${runNonce}`}
                  title={t.lab.allChecksPassed}
                  subtitle={challenge.title[lang]}
                />
              )}
              <div
                className={`rounded border p-4 sm:p-5 ${
                  validationResult.passed
                    ? 'border-[#111111] bg-[#F5F5F5] dark:border-white dark:bg-[#191919]'
                    : 'border-[#E7E7E7] bg-white dark:border-[#333333] dark:bg-[#191919]'
                }`}
              >
                <p className="text-sm font-semibold text-[#111111] dark:text-white">
                  {validationResult.passed ? t.lab.allChecksPassed : t.lab.checksRemaining}
                </p>
                <ul className="mt-3 space-y-2 border-t border-[#E7E7E7] pt-3 dark:border-[#262626]">
                  {validationResult.checks.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs">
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
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : (
            <div className="rounded border border-[#E7E7E7] bg-white p-4 sm:p-5 dark:border-[#262626] dark:bg-[#191919]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#777777] dark:text-[#A3A3A3]">
                  {t.lesson.requirementsTitle}
                </p>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] dark:text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.lab.solvedLabel}</span>
                  </span>
                )}
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {challenge.symptomOrCriteria.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-[#333333] dark:text-[#D4D4D4]"
                  >
                    <span className="font-mono text-[#777777] tabular-nums">0{idx + 1}.</span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </AnimatePresence>
      )}

      {/* Progressive Code Coach */}
      <CodeCoachPanel
        code={code}
        checks={validationResult?.checks}
        consoleLogs={logs}
        focusArea={challenge?.focusArea ?? activeTab}
        resetKey={challenge?.id ?? 'sandbox'}
      />
    </div>
  );
}
