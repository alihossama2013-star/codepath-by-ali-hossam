import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Code2,
  Columns2,
  Globe,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { extractHtmlTitle } from '../data/exerciseTasks';
import { PlaygroundStarter } from '../data/types';
import { buildSimulatorSrcDoc } from '../utils/simulatorRunner';
import { EASE_SETTLE, SPRING_SNAPPY } from './MotionPrimitives';

type SimulatorMode = 'preview' | 'edit' | 'split';

interface CodeSimulatorProps {
  initialCode: string;
  language?: string;
  starterBundle?: PlaygroundStarter;
  defaultOpen?: boolean;
  compact?: boolean;
  externalRunNonce?: number;
  hideCollapse?: boolean;
  titleLabel?: string;
}

export function CodeSimulator({
  initialCode,
  language = 'html',
  starterBundle,
  defaultOpen = true,
  compact = false,
  externalRunNonce = 0,
  hideCollapse = false,
  titleLabel,
}: CodeSimulatorProps) {
  const { t } = useApp();
  const simId = useId();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [mode, setMode] = useState<SimulatorMode>('preview');
  const [code, setCode] = useState(initialCode);
  const [runNonce, setRunNonce] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const activeTokenRef = useRef(0);

  useEffect(() => {
    setCode(initialCode);
    setLogs([]);
    setRunNonce((n) => n + 1);
  }, [initialCode]);

  useEffect(() => {
    if (externalRunNonce > 0) {
      setIsOpen(true);
      setLogs([]);
      setRunNonce((n) => n + 1);
    }
  }, [externalRunNonce]);

  const currentToken = runNonce + externalRunNonce * 1000;
  activeTokenRef.current = currentToken;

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

  const normalizedLang = language.toLowerCase();

  const browserTabTitle = useMemo(() => {
    if (normalizedLang === 'html') {
      return extractHtmlTitle(code) || t.lesson.untitledPage;
    }
    if (normalizedLang === 'css') return 'styles.css';
    if (normalizedLang === 'javascript' || normalizedLang === 'js') return 'app.js';
    if (normalizedLang === 'tsx' || normalizedLang === 'react') return 'App.tsx';
    if (normalizedLang === 'sql') return 'query.sql';
    if (normalizedLang === 'typescript' || normalizedLang === 'ts') return 'server.ts';
    return t.simulator.title;
  }, [code, normalizedLang, t.lesson.untitledPage, t.simulator.title]);

  const srcDoc = useMemo(() => {
    void currentToken;
    return buildSimulatorSrcDoc({
      language: normalizedLang,
      code,
      starterBundle,
      simId,
      token: currentToken,
      headInfoLabel: t.simulator.headInfoLabel,
    });
  }, [code, currentToken, normalizedLang, simId, starterBundle, t.simulator.headInfoLabel]);

  const handleRun = () => {
    setLogs([]);
    setRunNonce((n) => n + 1);
  };

  const handleReset = () => {
    setCode(initialCode);
    setLogs([]);
    setRunNonce((n) => n + 1);
  };

  const showConsole =
    logs.length > 0 ||
    normalizedLang === 'javascript' ||
    normalizedLang === 'js' ||
    normalizedLang === 'tsx' ||
    normalizedLang === 'react' ||
    normalizedLang === 'typescript' ||
    normalizedLang === 'ts' ||
    normalizedLang === 'sql';

  const frameHeightClass = compact ? 'min-h-[150px]' : 'min-h-[220px]';

  return (
    <AnimatePresence mode="wait" initial={false}>
      {!isOpen && !hideCollapse ? (
        <motion.div
          key="sim-collapsed"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: EASE_SETTLE }}
          className="flex items-center justify-between rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3.5 py-2 dark:border-[#262626] dark:bg-[#191919]"
        >
          <div className="flex items-center gap-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
            <Globe className="h-3.5 w-3.5 text-[#111111] dark:text-white" aria-hidden="true" />
            <span className="font-medium text-[#111111] dark:text-white">
              {titleLabel ?? t.simulator.title}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono uppercase">{normalizedLang}</span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded bg-[#111111] px-3 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>{t.simulator.simulateBtn}</span>
            <ChevronDown className="h-3 w-3" aria-hidden="true" />
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          key="sim-expanded"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: EASE_SETTLE }}
          className="overflow-hidden rounded border border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#191919]"
        >
          {/* Simulator Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E7E7] bg-[#F5F5F5] px-3.5 py-2 dark:border-[#262626] dark:bg-[#141414]">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111] dark:text-white">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{titleLabel ?? t.simulator.title}</span>
              </div>

              <span className="hidden text-[#CCCCCC] sm:inline dark:text-[#333333]" aria-hidden="true">
                |
              </span>

              <div
                className="hidden max-w-[200px] items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#555555] sm:flex dark:border-[#2A2A2A] dark:bg-[#111111] dark:text-[#D4D4D4]"
                dir="ltr"
              >
                <span className="truncate">{browserTabTitle}</span>
              </div>
            </div>

            {/* Mode Tabs & Actions */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'preview', label: t.simulator.previewTab, Icon: Globe, responsive: '' },
                  { id: 'edit', label: t.simulator.editCodeTab, Icon: Code2, responsive: '' },
                  { id: 'split', label: t.simulator.splitTab, Icon: Columns2, responsive: 'hidden md:inline-flex' },
                ] as const
              ).map(({ id, label, Icon, responsive }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${responsive} ${
                      active
                        ? 'text-white dark:text-[#111111]'
                        : 'text-[#555555] hover:bg-[#EAEAEA] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:bg-[#222222] dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`sim-mode-${simId}`}
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded bg-[#111111] dark:bg-white"
                      />
                    )}
                    <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}

              <span className="mx-0.5 text-[#CCCCCC] dark:text-[#333333]" aria-hidden="true">
                ·
              </span>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleRun}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-[#111111] bg-[#111111] px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#2B2B2B] dark:border-white dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{t.simulator.runBtn}</span>
              </motion.button>

              {code !== initialCode && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-[#E7E7E7] bg-white px-2.5 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] dark:border-[#333333] dark:bg-[#191919] dark:text-white dark:hover:bg-[#262626]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.simulator.resetBtn}</span>
                </motion.button>
              )}

              {!hideCollapse && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  aria-label={t.simulator.hideBtn}
                  className="inline-flex items-center gap-1 rounded border border-[#E7E7E7] bg-white px-2 py-1 text-xs text-[#555555] hover:text-[#111111] dark:border-[#333333] dark:bg-[#191919] dark:text-[#A3A3A3] dark:hover:text-white"
                >
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Main Simulator Body */}
          <div
            className={`grid grid-cols-1 ${
              mode === 'split'
                ? 'md:grid-cols-2 md:divide-x md:divide-[#E7E7E7] md:dark:divide-[#262626]'
                : ''
            }`}
          >
            {(mode === 'edit' || mode === 'split') && (
              <div className="flex flex-col bg-[#111111]">
                <textarea
                  value={code}
                  onChange={(e) => {
                    setLogs([]);
                    setCode(e.target.value);
                  }}
                  spellCheck={false}
                  aria-label={`${t.simulator.editCodeTab} (${normalizedLang})`}
                  className={`code-ltr w-full flex-1 resize-y bg-[#111111] p-4 font-mono text-[12.5px] leading-6 text-[#F5F5F5] focus:outline-none ${frameHeightClass}`}
                />
              </div>
            )}

            {(mode === 'preview' || mode === 'split') && (
              <div className="flex flex-col bg-white">
                <iframe
                  key={`${simId}-${currentToken}`}
                  title={`${t.simulator.title} — ${browserTabTitle}`}
                  sandbox="allow-scripts"
                  srcDoc={srcDoc}
                  className={`w-full flex-1 border-0 bg-white ${frameHeightClass}`}
                />
              </div>
            )}
          </div>

          {/* Live Console Output Bar */}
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
              <div className="code-ltr max-h-24 overflow-y-auto px-3.5 py-2 font-mono text-xs text-[#E7E7E7]">
                {logs.length === 0 ? (
                  <span className="text-[#777777]">—</span>
                ) : (
                  logs.map((line, i) => (
                    <motion.div
                      key={`${i}-${line}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16, ease: EASE_SETTLE }}
                      className="border-b border-[#1E1E1E] py-0.5 last:border-b-0"
                    >
                      {line}
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
