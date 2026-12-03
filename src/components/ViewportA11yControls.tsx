import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PlaygroundStarter } from '../data/types';
import { runA11yInspection } from '../utils/a11yInspector';

export type ViewportPreset = 'mobile' | 'tablet' | 'desktop' | 'custom';

export function getViewportWidthStyle(preset: ViewportPreset, customWidth: number): string {
  if (preset === 'mobile') return '375px';
  if (preset === 'tablet') return '768px';
  if (preset === 'custom') return `${Math.max(320, Math.min(1280, customWidth))}px`;
  return '100%';
}

interface ViewportA11yControlsProps {
  preset: ViewportPreset;
  onPresetChange: (preset: ViewportPreset) => void;
  customWidth: number;
  onCustomWidthChange: (width: number) => void;
  code: PlaygroundStarter;
  showViewportBar?: boolean;
}

export function ViewportA11yControls({
  preset,
  onPresetChange,
  customWidth,
  onCustomWidthChange,
  code,
  showViewportBar = true,
}: ViewportA11yControlsProps) {
  const { t, lang } = useApp();
  const [a11yOpen, setA11yOpen] = useState(false);

  const report = useMemo(() => runA11yInspection(code), [code]);
  const activeWidthLabel =
    preset === 'mobile'
      ? '375px'
      : preset === 'tablet'
        ? '768px'
        : preset === 'custom'
          ? `${customWidth}px`
          : '100%';

  return (
    <div className="border-b border-[#E7E7E7] bg-[#F5F5F5] dark:border-[#262626] dark:bg-[#191919]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        {showViewportBar ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
              {t.inspector.viewportLabel}:
            </span>
            {(
              [
                { id: 'mobile', label: t.inspector.mobileLabel, Icon: Smartphone },
                { id: 'tablet', label: t.inspector.tabletLabel, Icon: Tablet },
                { id: 'desktop', label: t.inspector.desktopLabel, Icon: Monitor },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = preset === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onPresetChange(id)}
                  className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                      : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-[#A3A3A3] dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}

            <div className="ms-1 hidden items-center gap-1.5 sm:inline-flex" dir="ltr">
              <input
                type="range"
                min={320}
                max={1024}
                step={8}
                aria-label={t.inspector.customWidthLabel}
                value={
                  preset === 'mobile'
                    ? 375
                    : preset === 'tablet'
                      ? 768
                      : preset === 'custom'
                        ? customWidth
                        : 1024
                }
                onChange={(e) => {
                  onCustomWidthChange(Number(e.target.value));
                  onPresetChange('custom');
                }}
                className="h-1.5 w-20 accent-[#111111] dark:accent-white"
              />
              <span className="font-mono text-[11px] text-[#777777] tabular-nums dark:text-[#A3A3A3]">
                {activeWidthLabel}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-[11px] font-medium text-[#777777] dark:text-[#A3A3A3]">
            {t.inspector.a11yTitle}
          </div>
        )}

        <button
          type="button"
          onClick={() => setA11yOpen((o) => !o)}
          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            a11yOpen || report.errorCount > 0
              ? 'border-[#111111] bg-white text-[#111111] dark:border-white dark:bg-[#111111] dark:text-white'
              : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-[#A3A3A3] dark:hover:text-white'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.inspector.togglePanelBtn}</span>
          <span className="font-mono tabular-nums">
            {report.score}%
            {report.errorCount > 0 ? ` · ${report.errorCount}!` : ''}
          </span>
          <ChevronDown
            className={`h-3 w-3 transition-transform ${a11yOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {a11yOpen && (
        <div className="border-t border-[#E7E7E7] bg-white px-3 py-3 dark:border-[#262626] dark:bg-[#141414]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#111111] dark:text-white">
              {t.inspector.a11yTitle} · {t.inspector.a11yScoreLabel}:{' '}
              <span className="font-mono tabular-nums">{report.score}/100</span>
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px] text-[#777777] tabular-nums dark:text-[#A3A3A3]">
              <span>
                {t.inspector.errorsLabel}: {report.errorCount}
              </span>
              <span>
                {t.inspector.warningsLabel}: {report.warningCount}
              </span>
              <span>
                {t.inspector.passedLabel}: {report.passCount}
              </span>
            </div>
          </div>

          {report.findings.length === 0 ? (
            <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3]">
              {t.inspector.noIssuesLabel}
            </p>
          ) : (
            <ul className="mt-2.5 max-h-44 space-y-2 overflow-y-auto">
              {report.findings.map((finding) => (
                <li
                  key={finding.id}
                  className="flex items-start gap-2 rounded border border-[#E7E7E7] bg-[#FAFAFA] px-2.5 py-2 text-xs dark:border-[#262626] dark:bg-[#191919]"
                >
                  {finding.severity === 'error' ? (
                    <XCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111] dark:text-white"
                      aria-hidden="true"
                    />
                  ) : finding.severity === 'warning' ? (
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#555555] dark:text-[#CCCCCC]"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#777777] dark:text-[#A3A3A3]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-[#111111] dark:text-white">
                        {finding.title[lang]}
                      </span>
                      <span className="code-ltr font-mono text-[10px] text-[#777777] dark:text-[#A3A3A3]">
                        [{finding.rule}]
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
                      {finding.detail[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
