import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Database,
  Download,
  ExternalLink,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FIREBASE_CONSOLE_DATA_URL, OWNER_ADMIN_EMAIL } from '../lib/firebase';
import {
  fetchAllWorkspacesForOwner,
  fetchDraftsForOwner,
  formatFirestoreTimestamp,
  RemoteDraftDoc,
  RemoteWorkspaceDoc,
} from '../services/firestoreWorkspace';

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

  if (!isOwnerAdmin || !ownerVaultOpen) return null;

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const colHeaders = [
    { letter: 'A', label: lang === 'ar' ? 'الاسم' : 'Name' },
    { letter: 'B', label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email' },
    { letter: 'C', label: lang === 'ar' ? 'الدور' : 'Role' },
    { letter: 'D', label: t.ownerVault.lessonsLabel },
    { letter: 'E', label: t.ownerVault.videosLabel },
    { letter: 'F', label: t.ownerVault.projectsLabel },
    { letter: 'G', label: t.ownerVault.examsLabel },
    { letter: 'H', label: t.ownerVault.tokensLabel },
    { letter: 'I', label: t.ownerVault.achievementsLabel },
    { letter: 'J', label: lang === 'ar' ? 'أفضل درجات الاختبارات' : 'Track Exam Best Scores' },
    { letter: 'K', label: lang === 'ar' ? 'اللغة / المظهر' : 'Lang · Theme' },
    { letter: 'L', label: t.ownerVault.lastActiveLabel },
    { letter: 'M', label: t.ownerVault.playgroundHeading },
    { letter: 'N', label: 'UID' },
  ];

  return (
    <section
      aria-label={t.ownerVault.title}
      className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col bg-white dark:bg-[#111111]"
    >
      {/* Full-Screen Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E7E7E7] bg-[#F5F5F5] px-4 py-4 sm:flex-row sm:items-center sm:px-6 dark:border-[#262626] dark:bg-[#191919]">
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
          <h1 className="mt-1 text-lg font-bold text-[#111111] dark:text-white">
            {t.ownerVault.title}
          </h1>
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
            className="inline-flex h-8 items-center gap-1.5 rounded border border-[#E7E7E7] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-white"
          >
            <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'رجوع' : 'Back'}</span>
          </button>
        </div>
      </div>

      {/* Exact Same 4 KPI Blocks Strip + Search Bar */}
      <div className="flex flex-col gap-3 border-b border-[#E7E7E7] px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between dark:border-[#262626]">
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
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

        <div className="relative w-full lg:w-80">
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

      {/* Main Excel-Style Rows & Columns Spreadsheet */}
      <div className="min-h-[260px] flex-1 overflow-auto border-b border-[#E7E7E7] bg-[#FAFAFA] dark:border-[#262626] dark:bg-[#0E0E0E]">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.ownerVault.loadingText}
          </div>
        ) : errorMsg ? (
          <div className="p-5 text-xs text-[#111111] dark:text-white">{errorMsg}</div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#777777] dark:text-[#A3A3A3]">
            {t.ownerVault.emptyText}
          </div>
        ) : (
          <table className="w-full border-collapse text-xs">
            <thead className="sticky top-0 z-20">
              {/* Excel Column Letters Row */}
              <tr className="bg-[#ECECEC] dark:bg-[#1D1D1D]">
                <th
                  scope="col"
                  className="sticky start-0 z-30 w-11 min-w-[44px] border border-[#D4D4D4] bg-[#E5E5E5] px-2 py-1 text-center font-mono text-[10px] font-semibold text-[#666666] dark:border-[#2E2E2E] dark:bg-[#242424] dark:text-[#A3A3A3]"
                >
                  #
                </th>
                {colHeaders.map((col, idx) => (
                  <th
                    key={col.letter}
                    scope="col"
                    className={`border border-[#D4D4D4] px-2 py-1 text-center font-mono text-[10px] font-semibold text-[#666666] dark:border-[#2E2E2E] dark:text-[#A3A3A3] ${
                      idx === 0
                        ? 'sticky start-[44px] z-30 bg-[#E5E5E5] dark:bg-[#242424]'
                        : 'bg-[#ECECEC] dark:bg-[#1D1D1D]'
                    }`}
                  >
                    {col.letter}
                  </th>
                ))}
              </tr>

              {/* Column Titles Row */}
              <tr className="bg-[#F5F5F5] dark:bg-[#171717]">
                <th
                  scope="col"
                  className="sticky start-0 z-30 w-11 min-w-[44px] border border-[#D4D4D4] bg-[#EEEEEE] px-2 py-2 text-center font-mono text-[11px] font-semibold text-[#555555] dark:border-[#2E2E2E] dark:bg-[#202020] dark:text-[#A3A3A3]"
                >
                  Row
                </th>
                {colHeaders.map((col, idx) => (
                  <th
                    key={col.label}
                    scope="col"
                    className={`whitespace-nowrap border border-[#D4D4D4] px-3 py-2 text-start text-[11px] font-semibold text-[#111111] dark:border-[#2E2E2E] dark:text-white ${
                      idx === 0
                        ? 'sticky start-[44px] z-30 min-w-[170px] bg-[#EEEEEE] dark:bg-[#202020]'
                        : 'bg-[#F5F5F5] dark:bg-[#171717]'
                    }`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((item, rowIdx) => {
                const active = item.uid === selectedUid;
                const isSelfOwner =
                  item.email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase();
                const examScoresText =
                  Object.entries(item.progress?.trackExamScores ?? {})
                    .map(([trackId, score]) => `${trackId}: ${score}%`)
                    .join(' · ') || '—';
                const playgroundPreview = (item.playgroundCode?.html || '—')
                  .replace(/\s+/g, ' ')
                  .trim();

                return (
                  <tr
                    key={item.uid}
                    onClick={() => setSelectedUid(item.uid)}
                    className={`cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : rowIdx % 2 === 0
                          ? 'bg-white text-[#111111] hover:bg-[#F5F5F5] dark:bg-[#121212] dark:text-white dark:hover:bg-[#1B1B1B]'
                          : 'bg-[#FAFAFA] text-[#111111] hover:bg-[#F5F5F5] dark:bg-[#151515] dark:text-white dark:hover:bg-[#1B1B1B]'
                    }`}
                  >
                    {/* Sticky Row Index */}
                    <td
                      className={`sticky start-0 z-10 border border-[#D4D4D4] px-2 py-2 text-center font-mono text-[11px] tabular-nums dark:border-[#2A2A2A] ${
                        active
                          ? 'bg-[#222222] font-bold text-white dark:bg-[#E7E7E7] dark:text-[#111111]'
                          : 'bg-[#F2F2F2] text-[#666666] dark:bg-[#1C1C1C] dark:text-[#A3A3A3]'
                      }`}
                    >
                      {rowIdx + 1}
                    </td>

                    {/* A: Name */}
                    <td
                      className={`sticky start-[44px] z-10 max-w-[200px] truncate border border-[#D4D4D4] px-3 py-2 font-semibold dark:border-[#2A2A2A] ${
                        active
                          ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                          : rowIdx % 2 === 0
                            ? 'bg-white dark:bg-[#121212]'
                            : 'bg-[#FAFAFA] dark:bg-[#151515]'
                      }`}
                    >
                      {item.displayName || item.email}
                    </td>

                    {/* B: Email */}
                    <td className="max-w-[230px] truncate border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]">
                      {item.email}
                    </td>

                    {/* C: Role */}
                    <td className="whitespace-nowrap border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]">
                      {isSelfOwner ? (
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                            active
                              ? 'border-white/40 text-white dark:border-[#111111]/40 dark:text-[#111111]'
                              : 'border-[#E7E7E7] text-[#111111] dark:border-[#333333] dark:text-white'
                          }`}
                        >
                          {t.ownerVault.roleOwnerBadge}
                        </span>
                      ) : (
                        'learner'
                      )}
                    </td>

                    {/* D: Lessons */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {item.progress?.completedLessons?.length ?? 0}
                    </td>

                    {/* E: Videos */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {item.progress?.completedTrackVideos?.length ?? 0}
                    </td>

                    {/* F: Projects */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {item.progress?.completedProjects?.length ?? 0}
                    </td>

                    {/* G: Exams */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {item.progress?.passedTrackExams?.length ?? 0}
                    </td>

                    {/* H: Tokens */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {Object.keys(item.tokens ?? {}).length}
                    </td>

                    {/* I: Achievements */}
                    <td className="border border-[#D4D4D4] px-3 py-2 text-end font-mono tabular-nums dark:border-[#2A2A2A]">
                      {Object.keys(item.achievements ?? {}).length}
                    </td>

                    {/* J: Track Exam Best Scores */}
                    <td
                      title={examScoresText}
                      className="max-w-[220px] truncate border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]"
                    >
                      {examScoresText}
                    </td>

                    {/* K: Lang · Theme */}
                    <td className="whitespace-nowrap border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]">
                      {item.lang.toUpperCase()} · {item.theme}
                    </td>

                    {/* L: Updated */}
                    <td className="whitespace-nowrap border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]">
                      {formatFirestoreTimestamp(item.updatedAt, lang)}
                    </td>

                    {/* M: Saved Playground Code Preview */}
                    <td
                      dir="ltr"
                      title={item.playgroundCode?.html || '—'}
                      className="max-w-[240px] truncate border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]"
                    >
                      {playgroundPreview}
                    </td>

                    {/* N: UID */}
                    <td
                      title={item.uid}
                      className="max-w-[230px] truncate border border-[#D4D4D4] px-3 py-2 font-mono text-[11px] dark:border-[#2A2A2A]"
                    >
                      {item.uid}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Exact Same Selected Learner Detail Blocks (Full-Width Bottom Section) */}
      <div className="bg-white px-4 py-5 sm:px-6 dark:bg-[#111111]">
        {!selectedRecord ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <Database className="h-7 w-7 text-[#777777] dark:text-[#A3A3A3]" aria-hidden="true" />
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
              {t.ownerVault.selectLearnerHint}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-2 border-b border-[#E7E7E7] pb-3 sm:flex-row sm:items-end dark:border-[#262626]">
              <div>
                <h2 className="text-base font-bold text-[#111111] dark:text-white">
                  {selectedRecord.displayName || selectedRecord.email}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
                  {selectedRecord.email} · UID: {selectedRecord.uid}
                </p>
              </div>
              <p className="font-mono text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                {t.ownerVault.lastActiveLabel}:{' '}
                {formatFirestoreTimestamp(selectedRecord.updatedAt, lang)} ·{' '}
                {selectedRecord.lang.toUpperCase()} · {selectedRecord.theme}
              </p>
            </div>

            {/* Exact Same 6 Stat Blocks */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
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

            {/* Exact Same Lower Detail Blocks Side-by-Side */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {Object.keys(selectedRecord.progress?.trackExamScores ?? {}).length > 0 && (
                <div className="rounded border border-[#E7E7E7] p-3.5 lg:col-span-4 dark:border-[#262626]">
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

              <div
                className={`rounded border border-[#E7E7E7] p-3.5 dark:border-[#262626] ${
                  Object.keys(selectedRecord.progress?.trackExamScores ?? {}).length > 0
                    ? 'lg:col-span-4'
                    : 'lg:col-span-6'
                }`}
              >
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

              <div
                className={`rounded border border-[#E7E7E7] p-3.5 dark:border-[#262626] ${
                  Object.keys(selectedRecord.progress?.trackExamScores ?? {}).length > 0
                    ? 'lg:col-span-4'
                    : 'lg:col-span-6'
                }`}
              >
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
                  <div className="max-h-36 space-y-2 overflow-y-auto">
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
          </div>
        )}
      </div>
    </section>
  );
}
