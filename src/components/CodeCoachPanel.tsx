import { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Lightbulb, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { CodeQuizCheck, PlaygroundStarter, SimulatorLanguage } from '../data/types';
import { runA11yInspection } from '../utils/a11yInspector';
import { buildProgressiveHints } from '../utils/codeCoach';
import { EASE_SETTLE } from './MotionPrimitives';

interface CodeCoachPanelProps {
  code: PlaygroundStarter;
  checks?: CodeQuizCheck[];
  consoleLogs?: string[];
  focusArea?: SimulatorLanguage | 'js';
  resetKey?: string;
}

export function CodeCoachPanel({
  code,
  checks,
  consoleLogs,
  focusArea = 'js',
  resetKey,
}: CodeCoachPanelProps) {
  const { t, lang } = useApp();
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    setRevealedCount(0);
  }, [resetKey]);

  const a11yReport = useMemo(() => runA11yInspection(code), [code]);
  const hints = useMemo(
    () =>
      buildProgressiveHints({
        lang,
        code,
        checks,
        consoleLogs,
        a11yReport,
        focusArea,
      }),
    [lang, code, checks, consoleLogs, a11yReport, focusArea]
  );

  const visibleHints = hints.slice(0, revealedCount);
  const canRevealMore = revealedCount < hints.length;

  return (
    <section className="rounded border border-[#E7E7E7] bg-white p-4 sm:p-5 dark:border-[#262626] dark:bg-[#191919]">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#E7E7E7] bg-[#F5F5F5] text-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#111111] dark:text-white">
                {t.coach.title}
              </h3>
              <span className="font-mono text-[11px] text-[#777777] tabular-nums dark:text-[#A3A3A3]">
                {t.coach.hintsShownLabel}: {revealedCount}/{hints.length}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#777777] dark:text-[#A3A3A3]">
              {t.coach.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {revealedCount > 0 && (
            <button
              type="button"
              onClick={() => setRevealedCount(0)}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#777777] hover:text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-[#A3A3A3] dark:hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{t.coach.resetBtn}</span>
            </button>
          )}
          <button
            type="button"
            disabled={!canRevealMore}
            onClick={() => setRevealedCount((c) => Math.min(hints.length, c + 1))}
            className={`inline-flex h-8 items-center gap-1.5 rounded px-3.5 text-xs font-medium transition-colors ${
              canRevealMore
                ? 'bg-[#111111] text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]'
                : 'cursor-not-allowed border border-[#E7E7E7] bg-[#F5F5F5] text-[#777777] dark:border-[#262626] dark:bg-[#141414] dark:text-[#666666]'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t.coach.revealNextBtn} ({Math.min(revealedCount + 1, hints.length)}/{hints.length})
            </span>
          </button>
        </div>
      </div>

      {revealedCount === 0 ? (
        <p className="mt-3 border-t border-[#E7E7E7] pt-3 text-xs text-[#777777] dark:border-[#262626] dark:text-[#A3A3A3]">
          {t.coach.emptyPrompt}
        </p>
      ) : (
        <div className="mt-3 space-y-2.5 border-t border-[#E7E7E7] pt-3 dark:border-[#262626]">
          <AnimatePresence initial={false}>
            {visibleHints.map((hint) => (
              <motion.div
                key={hint.tier}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_SETTLE }}
                className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#141414]"
              >
                <p className="font-mono text-[11px] font-semibold text-[#111111] dark:text-white">
                  {hint.heading}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#333333] dark:text-[#D4D4D4]">
                  {hint.body}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
