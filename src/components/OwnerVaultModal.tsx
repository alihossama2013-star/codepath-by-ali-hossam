import { useEffect, useMemo, useState } from 'react';
import {
  Database,
  Download,
  ExternalLink,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { FIREBASE_CONSOLE_DATA_URL, OWNER_ADMIN_EMAIL } from '../lib/firebase';
import {
  fetchAllWorkspacesForOwner,
  fetchDraftsForOwner,
  formatFirestoreTimestamp,
  RemoteDraftDoc,
  RemoteWorkspaceDoc,
} from '../services/firestoreWorkspace';
import { EASE_SETTLE } from './MotionPrimitives';

export function OwnerVaultModal() {
  const { t, lang, isOwnerAdmin, ownerVaultOpen, setOwnerVaultOpen } = useApp();
  const [records, setRecords] = useState<RemoteWorkspaceDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<RemoteDraftDoc[]>([]);
  const [draftsLoading, setDraftsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadAllWorkspaces = async () => {
    if (!isOwnerAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await fetchAllWorkspacesForOwner();
      setRecords(list);
      if (list.length > 0 && (!selectedUid || !list.some((item) => item.uid === selectedUid))) {
        setSelectedUid(list[0].uid);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (ownerVaultOpen && isOwnerAdmin) {
      void loadAllWorkspaces();
    }
  }, [ownerVaultOpen, isOwnerAdmin]);

  useEffect(() => {
    if (!ownerVaultOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOwnerVaultOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ownerVaultOpen, setOwnerVaultOpen]);

  useEffect(() => {
    if (!ownerVaultOpen || !isOwnerAdmin || !selectedUid) {
      setDrafts([]);
      return;
    }
    let active = true;
    setDraftsLoading(true);
    fetchDraftsForOwner(selectedUid)
      .then((list) => {
        if (active) setDrafts(list);
      })
      .catch(() => {
        if (active) setDrafts([]);
      })
      .finally(() => {
        if (active) setDraftsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [ownerVaultOpen, isOwnerAdmin, selectedUid]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.email.toLowerCase().includes(q) ||
        r.displayName.toLowerCase().includes(q) ||
        r.uid.toLowerCase().includes(q)
    );
  }, [records, search]);

  const selectedRecord = useMemo(
    () => records.find((r) => r.uid === selectedUid) ?? null,
    [records, selectedUid]
  );

  const totals = useMemo(() => {
    let lessons = 0;
    let exams = 0;
    let tokens = 0;
    for (const r of records) {
      lessons += r.progress?.completedLessons?.length ?? 0;
      exams += r.progress?.passedTrackExams?.length ?? 0;
      tokens += Object.keys(r.tokens ?? {}).length;
    }
    return { users: records.length, lessons, exams, tokens };
  }, [records]);

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        totalUsers: records.length,
        users: records,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `codepath-firebase-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOwnerAdmin) return null;

  return (
    <AnimatePresence>
      {ownerVaultOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setOwnerVaultOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.ownerVault.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded border border-[#E7E7E7] bg-white shadow-2xl dark:border-[#262626] dark:bg-[#111111]"
          >
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#E7E7E7] bg-[#F5F5F5] px-5 py-4 sm:flex-row sm:items-center sm:px-6 dark:border-[#262626] dark:bg-[#191919]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#111111] dark:text-white" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111111] dark:text-white">
                    {t.ownerVault.badgeSecret}
                  </span>
                  <span className="font-mono text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                    · {OWNER_ADMIN_EMAIL}
                  </span>
                </div>
                <h2 className="mt-1 text-lg font-bold text-[#111111] dark:text-white">
                  {t.ownerVault.title}
                </h2>
                <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
                  {t.ownerVault.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={FIREBASE_CONSOLE_DATA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.ownerVault.openConsoleBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void loadAllWorkspaces()}
                  disabled={loading}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111] disabled:opacity-50 dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                  <span>{t.ownerVault.refreshBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  disabled={records.length === 0}
                  className="inline-flex h-8 items-center gap-1.5 rounded bg-[#111111] px-3 text-xs font-medium text-white hover:bg-[#2B2B2B] disabled:opacity-50 dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.ownerVault.exportJsonBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOwnerVaultOpen(false)}
                  aria-label={t.dashboard.cancelBtn}
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E7E7E7] bg-white text-[#777777] hover:text-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-[#A3A3A3] dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 gap-3 border-b border-[#E7E7E7] px-5 py-3 sm:grid-cols-4 sm:px-6 dark:border-[#262626]">
              <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                  {t.ownerVault.totalUsersLabel}
                </p>
                <p className="font-mono text-lg font-bold text-[#111111] tabular-nums dark:text-white">
                  {totals.users}
                </p>
              </div>
              <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                  {t.ownerVault.totalCompletedLessonsLabel}
                </p>
                <p className="font-mono text-lg font-bold text-[#111111] tabular-nums dark:text-white">
                  {totals.lessons}
                </p>
              </div>
              <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                  {t.ownerVault.totalExamsPassedLabel}
                </p>
                <p className="font-mono text-lg font-bold text-[#111111] tabular-nums dark:text-white">
                  {totals.exams}
                </p>
              </div>
              <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#191919]">
                <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                  {t.ownerVault.totalTokensLabel}
                </p>
                <p className="font-mono text-lg font-bold text-[#111111] tabular-nums dark:text-white">
                  {totals.tokens}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-[#E7E7E7] overflow-hidden lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-[#262626]">
              {/* Left list */}
              <div className="flex min-h-0 flex-col lg:col-span-5">
                <div className="border-b border-[#E7E7E7] p-3 dark:border-[#262626]">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#777777]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={t.ownerVault.searchPlaceholder}
                      className="h-9 w-full rounded border border-[#E7E7E7] bg-[#F5F5F5] ps-9 pe-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none dark:border-[#333333] dark:bg-[#191919] dark:text-white dark:focus:border-white"
                    />
                  </div>
                </div>

                <div className="flex-1 divide-y divide-[#E7E7E7] overflow-y-auto dark:divide-[#262626]">
                  {loading ? (
                    <div className="p-6 text-center text-xs text-[#777777] dark:text-[#A3A3A3]">
                      {t.ownerVault.loadingText}
                    </div>
                  ) : errorMsg ? (
                    <div className="p-4 text-xs text-[#111111] dark:text-white">{errorMsg}</div>
                  ) : filteredRecords.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#777777] dark:text-[#A3A3A3]">
                      {t.ownerVault.emptyText}
                    </div>
                  ) : (
                    filteredRecords.map((item) => {
                      const active = item.uid === selectedUid;
                      const isSelfOwner =
                        item.email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase();
                      return (
                        <button
                          key={item.uid}
                          type="button"
                          onClick={() => setSelectedUid(item.uid)}
                          className={`w-full p-3.5 text-start transition-colors ${
                            active
                              ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                              : 'hover:bg-[#F5F5F5] dark:hover:bg-[#191919]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-semibold">
                              {item.displayName || item.email}
                            </span>
                            {isSelfOwner && (
                              <span
                                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                                  active
                                    ? 'border-white/40 text-white dark:border-[#111111]/40 dark:text-[#111111]'
                                    : 'border-[#E7E7E7] text-[#111111] dark:border-[#333333] dark:text-white'
                                }`}
                              >
                                {t.ownerVault.roleOwnerBadge}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-0.5 truncate font-mono text-[11px] ${
                              active
                                ? 'text-white/80 dark:text-[#111111]/80'
                                : 'text-[#777777] dark:text-[#A3A3A3]'
                            }`}
                          >
                            {item.email}
                          </p>
                          <div
                            className={`mt-2 flex flex-wrap gap-3 font-mono text-[11px] tabular-nums ${
                              active
                                ? 'text-white/80 dark:text-[#111111]/80'
                                : 'text-[#777777] dark:text-[#A3A3A3]'
                            }`}
                          >
                            <span>
                              {t.ownerVault.lessonsLabel}: {item.progress?.completedLessons?.length ?? 0}
                            </span>
                            <span>
                              {t.ownerVault.examsLabel}: {item.progress?.passedTrackExams?.length ?? 0}
                            </span>
                            <span>
                              {t.ownerVault.tokensLabel}: {Object.keys(item.tokens ?? {}).length}
                            </span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right inspector */}
              <div className="min-h-0 overflow-y-auto p-5 lg:col-span-7">
                {!selectedRecord ? (
                  <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                    <Database className="h-8 w-8 text-[#777777] dark:text-[#A3A3A3]" aria-hidden="true" />
                    <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
                      {t.ownerVault.selectLearnerHint}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="border-b border-[#E7E7E7] pb-4 dark:border-[#262626]">
                      <h3 className="text-base font-bold text-[#111111] dark:text-white">
                        {selectedRecord.displayName || selectedRecord.email}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
                        {selectedRecord.email} · UID: {selectedRecord.uid}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                        {t.ownerVault.lastActiveLabel}:{' '}
                        {formatFirestoreTimestamp(selectedRecord.updatedAt, lang)} ·{' '}
                        {selectedRecord.lang.toUpperCase()} · {selectedRecord.theme}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.lessonsLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {selectedRecord.progress?.completedLessons?.length ?? 0}
                        </p>
                      </div>
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.videosLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {selectedRecord.progress?.completedTrackVideos?.length ?? 0}
                        </p>
                      </div>
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.projectsLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {selectedRecord.progress?.completedProjects?.length ?? 0}
                        </p>
                      </div>
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.examsLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {selectedRecord.progress?.passedTrackExams?.length ?? 0}
                        </p>
                      </div>
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.tokensLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {Object.keys(selectedRecord.tokens ?? {}).length}
                        </p>
                      </div>
                      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 dark:border-[#262626] dark:bg-[#191919]">
                        <p className="text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.achievementsLabel}
                        </p>
                        <p className="mt-1 font-mono text-base font-bold text-[#111111] tabular-nums dark:text-white">
                          {Object.keys(selectedRecord.achievements ?? {}).length}
                        </p>
                      </div>
                    </div>

                    {/* Track exam & quiz breakdown */}
                    {Object.keys(selectedRecord.progress?.trackExamScores ?? {}).length > 0 && (
                      <div className="rounded border border-[#E7E7E7] p-3.5 dark:border-[#262626]">
                        <p className="mb-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                          Track Exam Best Scores
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(selectedRecord.progress.trackExamScores ?? {}).map(
                            ([trackId, score]) => (
                              <span
                                key={trackId}
                                className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-2.5 py-1 font-mono text-xs text-[#111111] dark:border-[#333333] dark:bg-[#191919] dark:text-white"
                              >
                                {trackId}: {score}%
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Playground code preview */}
                    <div className="rounded border border-[#E7E7E7] p-3.5 dark:border-[#262626]">
                      <p className="mb-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                        {t.ownerVault.playgroundHeading}
                      </p>
                      <pre
                        dir="ltr"
                        className="max-h-36 overflow-auto rounded bg-[#F5F5F5] p-2.5 font-mono text-[11px] text-[#111111] dark:bg-[#191919] dark:text-[#E7E7E7]"
                      >
                        {selectedRecord.playgroundCode?.html || '—'}
                      </pre>
                    </div>

                    {/* Subcollection Drafts */}
                    <div className="rounded border border-[#E7E7E7] p-3.5 dark:border-[#262626]">
                      <p className="mb-2 font-mono text-xs font-semibold text-[#111111] dark:text-white">
                        {t.ownerVault.draftsHeading} ({drafts.length})
                      </p>
                      {draftsLoading ? (
                        <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">...</p>
                      ) : drafts.length === 0 ? (
                        <p className="text-xs text-[#777777] dark:text-[#A3A3A3]">
                          {t.ownerVault.noDraftsText}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {drafts.map((d) => (
                            <div
                              key={d.draftKey}
                              className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-2.5 dark:border-[#262626] dark:bg-[#191919]"
                            >
                              <div className="flex items-center justify-between font-mono text-[11px] text-[#111111] dark:text-white">
                                <span>
                                  {d.kind} · {d.draftKey}
                                </span>
                                <span className="text-[#777777] dark:text-[#A3A3A3]">
                                  {formatFirestoreTimestamp(d.updatedAt, lang)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
