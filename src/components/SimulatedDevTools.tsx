import { useMemo, useState } from 'react';
import {
  Activity,
  Database,
  Layers,
  Terminal,
  Trash2,
  Wifi,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DevToolsDomSnapshot,
  DevToolsNetworkLog,
  NetworkFailureMode,
  NetworkThrottleConfig,
} from '../utils/simulatorRunner';

type DevToolsTab = 'console' | 'dom' | 'storage' | 'network';
type ConsoleFilter = 'all' | 'log' | 'warn' | 'error';

interface SimulatedDevToolsProps {
  logs: string[];
  onClearLogs: () => void;
  domSnapshot: DevToolsDomSnapshot | null;
  storageMap: Record<string, string>;
  onClearStorage: () => void;
  networkConfig: NetworkThrottleConfig;
  onNetworkConfigChange: (next: NetworkThrottleConfig) => void;
  networkLogs: DevToolsNetworkLog[];
  onClearNetworkLogs: () => void;
  onRunTestFetch?: () => void;
}

export function SimulatedDevTools({
  logs,
  onClearLogs,
  domSnapshot,
  storageMap,
  onClearStorage,
  networkConfig,
  onNetworkConfigChange,
  networkLogs,
  onClearNetworkLogs,
  onRunTestFetch,
}: SimulatedDevToolsProps) {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<DevToolsTab>('console');
  const [consoleFilter, setConsoleFilter] = useState<ConsoleFilter>('all');

  const filteredLogs = useMemo(() => {
    return logs.filter((line) => {
      if (consoleFilter === 'all') return true;
      if (consoleFilter === 'warn') return line.startsWith('[warn]');
      if (consoleFilter === 'error') return line.startsWith('[error]');
      return !line.startsWith('[warn]') && !line.startsWith('[error]');
    });
  }, [logs, consoleFilter]);

  const storageEntries = Object.entries(storageMap);

  const latencyProfiles: { label: string; ms: number }[] = [
    { label: 'Online (0ms)', ms: 0 },
    { label: 'Fast 3G (450ms)', ms: 450 },
    { label: 'Slow 3G (1800ms)', ms: 1800 },
  ];

  const failureModes: { id: NetworkFailureMode; label: string }[] = [
    { id: 'none', label: t.devtools.modeNormal },
    { id: '404', label: t.devtools.mode404 },
    { id: '500', label: t.devtools.mode500 },
    { id: 'network', label: t.devtools.modeOffline },
  ];

  return (
    <div className="overflow-hidden rounded border border-[#E7E7E7] bg-[#111111] text-[#E7E7E7] dark:border-[#262626]">
      {/* Tab Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] bg-[#191919] px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              {
                id: 'console',
                label: t.devtools.tabConsole,
                count: logs.length,
                Icon: Terminal,
              },
              {
                id: 'dom',
                label: t.devtools.tabDom,
                count: domSnapshot?.nodeCount ?? 0,
                Icon: Layers,
              },
              {
                id: 'storage',
                label: t.devtools.tabStorage,
                count: storageEntries.length,
                Icon: Database,
              },
              {
                id: 'network',
                label: t.devtools.tabNetwork,
                count: networkLogs.length,
                Icon: Wifi,
              },
            ] as const
          ).map(({ id, label, count, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white text-[#111111]'
                    : 'text-[#A3A3A3] hover:bg-[#262626] hover:text-white'
                }`}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span>{label}</span>
                {count > 0 && (
                  <span className="font-mono text-[10px] tabular-nums opacity-80">({count})</span>
                )}
              </button>
            );
          })}
        </div>

        {(networkConfig.latencyMs > 0 || networkConfig.failureMode !== 'none') && (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#D4D4D4]">
            <Activity className="h-3 w-3" aria-hidden="true" />
            <span>
              {networkConfig.latencyMs}ms · {networkConfig.failureMode.toUpperCase()}
            </span>
          </span>
        )}
      </div>

      {/* Console Tab */}
      {activeTab === 'console' && (
        <div>
          <div className="flex items-center justify-between border-b border-[#222222] bg-[#141414] px-3 py-1.5">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'all', label: t.devtools.filterAll },
                  { id: 'log', label: t.devtools.filterLog },
                  { id: 'warn', label: t.devtools.filterWarn },
                  { id: 'error', label: t.devtools.filterError },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setConsoleFilter(f.id)}
                  className={`rounded px-2 py-0.5 text-[11px] transition-colors ${
                    consoleFilter === f.id
                      ? 'bg-[#262626] font-semibold text-white'
                      : 'text-[#888888] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClearLogs}
              className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>{t.devtools.clearLogsBtn}</span>
            </button>
          </div>
          <div className="code-ltr h-36 overflow-y-auto p-3 font-mono text-xs">
            {filteredLogs.length === 0 ? (
              <span className="text-[#777777]">{t.playground.consoleEmpty}</span>
            ) : (
              filteredLogs.map((line, i) => {
                const isErr = line.startsWith('[error]');
                const isWarn = line.startsWith('[warn]');
                return (
                  <div
                    key={`${i}-${line}`}
                    className={`border-b border-[#1E1E1E] py-1 last:border-b-0 ${
                      isErr
                        ? 'text-white underline decoration-dotted'
                        : isWarn
                          ? 'text-[#D4D4D4]'
                          : 'text-[#E7E7E7]'
                    }`}
                  >
                    {line}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* DOM & State Tab */}
      {activeTab === 'dom' && (
        <div className="code-ltr h-44 overflow-y-auto p-3 font-mono text-xs">
          {!domSnapshot ? (
            <span className="text-[#777777]">Run preview to inspect live DOM elements.</span>
          ) : (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-4 border-b border-[#222222] pb-2 text-[11px] text-[#A3A3A3]">
                <span>
                  {t.devtools.domNodesLabel}:{' '}
                  <strong className="text-white tabular-nums">{domSnapshot.nodeCount}</strong>
                </span>
                <span>
                  {t.devtools.domInteractiveLabel}:{' '}
                  <strong className="text-white tabular-nums">
                    {domSnapshot.interactiveCount}
                  </strong>
                </span>
              </div>
              <div className="space-y-1">
                {domSnapshot.elements.map((node, idx) => (
                  <div key={idx} className="flex flex-wrap items-baseline gap-1.5 text-[11px]">
                    <span className="text-[#A3A3A3]">&lt;{node.tag}&gt;</span>
                    {node.id && <span className="text-white">#{node.id}</span>}
                    {node.classes && (
                      <span className="text-[#888888]">.{node.classes.split(/\s+/).join('.')}</span>
                    )}
                    {node.text && (
                      <span className="truncate text-[#CCCCCC]">&quot;{node.text}&quot;</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Storage Tab */}
      {activeTab === 'storage' && (
        <div>
          <div className="flex items-center justify-between border-b border-[#222222] bg-[#141414] px-3 py-1.5">
            <span className="font-mono text-[11px] text-[#A3A3A3]">
              localStorage ({storageEntries.length})
            </span>
            <button
              type="button"
              onClick={onClearStorage}
              className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>{t.devtools.clearStorageBtn}</span>
            </button>
          </div>
          <div className="code-ltr h-36 overflow-y-auto p-3 font-mono text-xs">
            {storageEntries.length === 0 ? (
              <span className="text-[#777777]">{t.devtools.storageEmpty}</span>
            ) : (
              <div className="space-y-1.5">
                {storageEntries.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-col gap-0.5 border-b border-[#1E1E1E] pb-1.5 last:border-b-0 sm:flex-row sm:gap-3"
                  >
                    <span className="shrink-0 font-semibold text-white">{k}:</span>
                    <span className="break-all text-[#CCCCCC]">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Network & Throttle Tab */}
      {activeTab === 'network' && (
        <div className="p-3 space-y-3">
          <div className="grid grid-cols-1 gap-3 border-b border-[#222222] pb-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-[11px] font-medium text-[#A3A3A3]">
                {t.devtools.latencyLabel}
              </p>
              <div className="flex flex-wrap gap-1.5" dir="ltr">
                {latencyProfiles.map((p) => {
                  const active = networkConfig.latencyMs === p.ms;
                  return (
                    <button
                      key={p.ms}
                      type="button"
                      onClick={() => onNetworkConfigChange({ ...networkConfig, latencyMs: p.ms })}
                      className={`rounded border px-2 py-1 font-mono text-[11px] transition-colors ${
                        active
                          ? 'border-white bg-white font-semibold text-[#111111]'
                          : 'border-[#333333] text-[#CCCCCC] hover:border-[#666666]'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-medium text-[#A3A3A3]">
                {t.devtools.failureLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {failureModes.map((m) => {
                  const active = networkConfig.failureMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onNetworkConfigChange({ ...networkConfig, failureMode: m.id })}
                      className={`rounded border px-2 py-1 text-[11px] transition-colors ${
                        active
                          ? 'border-white bg-white font-semibold text-[#111111]'
                          : 'border-[#333333] text-[#CCCCCC] hover:border-[#666666]'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            {onRunTestFetch ? (
              <button
                type="button"
                onClick={onRunTestFetch}
                className="rounded border border-[#444444] bg-[#191919] px-2.5 py-1 font-mono text-[11px] text-white hover:bg-[#262626]"
              >
                {t.devtools.testFetchBtn}
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onClearNetworkLogs}
              className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>{t.devtools.clearLogsBtn}</span>
            </button>
          </div>

          <div className="code-ltr max-h-28 overflow-y-auto font-mono text-[11px]">
            {networkLogs.length === 0 ? (
              <span className="text-[#777777]">{t.devtools.networkEmpty}</span>
            ) : (
              <div className="space-y-1">
                {networkLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 border-b border-[#1E1E1E] py-1 last:border-b-0"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="font-semibold text-white">{entry.method}</span>
                      <span className="truncate text-[#CCCCCC]">{entry.url}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 tabular-nums">
                      <span className={entry.ok ? 'text-[#E7E7E7]' : 'font-semibold text-white underline'}>
                        {entry.status}
                      </span>
                      <span className="text-[#888888]">{entry.durationMs}ms</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
