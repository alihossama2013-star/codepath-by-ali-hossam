import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Language, Theme } from '../i18n/translations';
import { PlaygroundStarter } from '../data/curriculum';
import { EarnedTokenRecord } from '../data/tokens';
import { EarnedAchievementRecord } from '../data/milestones';
import { WorkspaceProgressPayload, WorkspaceSnapshot } from '../utils/progressSync';

export interface VideoProgressRecord {
  maxVerifiedSec: number;
  buckets: number[];
}

export interface RemoteWorkspaceDoc {
  uid: string;
  email: string;
  displayName: string;
  role: 'learner';
  lang: Language;
  theme: Theme;
  progress: WorkspaceProgressPayload;
  tokens: Record<string, EarnedTokenRecord>;
  achievements: Record<string, EarnedAchievementRecord>;
  playgroundCode: PlaygroundStarter;
  videoProgress: Record<string, VideoProgressRecord>;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RemoteDraftDoc {
  uid: string;
  draftKey: string;
  kind: 'graduation' | 'lab';
  html: string;
  css: string;
  js: string;
  updatedAt?: unknown;
}

export interface OwnerSecretKeyDoc {
  uid: string;
  secretKey: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeStringArray(arr: string[] | undefined, maxLen: number): string[] {
  if (!Array.isArray(arr)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of arr) {
    if (typeof item === 'string' && item.length > 0 && item.length <= 128 && !seen.has(item)) {
      seen.add(item);
      out.push(item);
      if (out.length >= maxLen) break;
    }
  }
  return out;
}

function sanitizeNumberMap(
  map: Record<string, number> | undefined,
  maxEntries: number
): Record<string, number> {
  if (!map || typeof map !== 'object') return {};
  const entries = Object.entries(map).slice(0, maxEntries);
  const out: Record<string, number> = {};
  for (const [k, v] of entries) {
    if (typeof k === 'string' && k.length > 0 && k.length <= 128 && typeof v === 'number' && Number.isFinite(v)) {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeRecordMap<T extends Record<string, unknown>>(
  map: Record<string, T> | undefined,
  maxEntries: number,
  uid?: string
): Record<string, T> {
  if (!map || typeof map !== 'object') return {};
  const entries = Object.entries(map).slice(0, maxEntries);
  const out: Record<string, T> = {};
  for (const [k, v] of entries) {
    if (typeof k === 'string' && k.length > 0 && k.length <= 128 && v && typeof v === 'object') {
      out[k] = uid && 'uid' in v ? { ...v, uid } : { ...v };
    }
  }
  return out;
}

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.slice(0, maxLen);
}

export function collectLocalVideoProgress(): Record<string, VideoProgressRecord> {
  if (typeof window === 'undefined') return {};
  const result: Record<string, VideoProgressRecord> = {};
  const prefix = 'codepath_video_prog_';
  try {
    for (let i = 0; i < localStorage.length && Object.keys(result).length < 20; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(prefix)) continue;
      const trackKey = key.slice(prefix.length).slice(0, 64);
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Partial<VideoProgressRecord>;
      const buckets = Array.isArray(parsed.buckets)
        ? parsed.buckets
            .filter((n): n is number => typeof n === 'number' && Number.isFinite(n) && n >= 0)
            .slice(0, 5000)
        : [];
      result[trackKey] = {
        maxVerifiedSec:
          typeof parsed.maxVerifiedSec === 'number' && Number.isFinite(parsed.maxVerifiedSec)
            ? Math.max(0, Math.floor(parsed.maxVerifiedSec))
            : 0,
        buckets,
      };
    }
  } catch {
    return result;
  }
  return result;
}

export function applyRemoteVideoProgressToLocal(
  videoProgress: Record<string, VideoProgressRecord> | undefined,
  replaceLocal = false
): void {
  if (typeof window === 'undefined' || !videoProgress) return;
  const prefix = 'codepath_video_prog_';
  for (const [trackKey, remote] of Object.entries(videoProgress)) {
    if (!trackKey || !remote) continue;
    try {
      const storageKey = `${prefix}${trackKey}`;
      let existing: Partial<VideoProgressRecord> = {};
      if (!replaceLocal) {
        const existingRaw = localStorage.getItem(storageKey);
        if (existingRaw) {
          existing = JSON.parse(existingRaw) as Partial<VideoProgressRecord>;
        }
      }
      const mergedBuckets = Array.from(
        new Set([
          ...(Array.isArray(existing.buckets)
            ? existing.buckets.filter((n): n is number => typeof n === 'number' && n >= 0)
            : []),
          ...(Array.isArray(remote.buckets)
            ? remote.buckets.filter((n): n is number => typeof n === 'number' && n >= 0)
            : []),
        ])
      )
        .sort((a, b) => a - b)
        .slice(0, 5000);

      const merged: VideoProgressRecord = {
        maxVerifiedSec: Math.max(
          typeof existing.maxVerifiedSec === 'number' ? existing.maxVerifiedSec : 0,
          typeof remote.maxVerifiedSec === 'number' ? remote.maxVerifiedSec : 0
        ),
        buckets: mergedBuckets,
      };
      localStorage.setItem(storageKey, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
  }
}

export function collectLocalDrafts(): {
  draftKey: string;
  kind: 'graduation' | 'lab';
  code: PlaygroundStarter;
}[] {
  if (typeof window === 'undefined') return [];
  const drafts: { draftKey: string; kind: 'graduation' | 'lab'; code: PlaygroundStarter }[] = [];
  const gradPrefix = 'codepath_grad_draft_';
  const labPrefix = 'codepath_lab_draft_';

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;
      let kind: 'graduation' | 'lab' | null = null;
      let rawKey = '';
      if (key.startsWith(gradPrefix)) {
        kind = 'graduation';
        rawKey = `grad_${key.slice(gradPrefix.length)}`;
      } else if (key.startsWith(labPrefix)) {
        kind = 'lab';
        rawKey = `lab_${key.slice(labPrefix.length)}`;
      }
      if (!kind) continue;
      const safeKey = rawKey.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
      if (!VALID_ID_REGEX.test(safeKey)) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Partial<PlaygroundStarter>;
      if (
        typeof parsed.html === 'string' &&
        typeof parsed.css === 'string' &&
        typeof parsed.js === 'string'
      ) {
        drafts.push({
          draftKey: safeKey,
          kind,
          code: {
            html: clampString(parsed.html, 50000),
            css: clampString(parsed.css, 50000),
            js: clampString(parsed.js, 50000),
          },
        });
      }
    }
  } catch {
    return drafts;
  }
  return drafts;
}

export function applyRemoteDraftsToLocal(
  drafts: RemoteDraftDoc[],
  overwriteExisting = false
): void {
  if (typeof window === 'undefined') return;
  for (const draft of drafts) {
    try {
      let targetKey = '';
      if (draft.kind === 'graduation' && draft.draftKey.startsWith('grad_')) {
        targetKey = `codepath_grad_draft_${draft.draftKey.slice('grad_'.length)}`;
      } else if (draft.kind === 'lab' && draft.draftKey.startsWith('lab_')) {
        targetKey = `codepath_lab_draft_${draft.draftKey.slice('lab_'.length)}`;
      }
      if (!targetKey) continue;
      if (overwriteExisting || !localStorage.getItem(targetKey)) {
        localStorage.setItem(
          targetKey,
          JSON.stringify({
            html: draft.html,
            css: draft.css,
            js: draft.js,
          })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }
}

export function buildFirestoreProgressPayload(
  progress: WorkspaceProgressPayload
): Record<string, unknown> {
  return {
    completedLessons: sanitizeStringArray(progress.completedLessons, 300),
    completedTrackVideos: sanitizeStringArray(progress.completedTrackVideos, 20),
    passedTrackExams: sanitizeStringArray(progress.passedTrackExams, 20),
    trackExamScores: sanitizeNumberMap(progress.trackExamScores, 20),
    completedProjects: sanitizeStringArray(progress.completedProjects, 20),
    readLessons: sanitizeStringArray(progress.readLessons, 300),
    passedExercises: sanitizeStringArray(progress.passedExercises, 300),
    passedSubExercises: sanitizeStringArray(progress.passedSubExercises, 500),
    quizScores: sanitizeNumberMap(progress.quizScores, 300),
    completionDates: sanitizeStringArray(progress.completionDates, 3650),
    activeLessonId: clampString(progress.activeLessonId, 128, 'html-1-1'),
    activeProjectId: clampString(progress.activeProjectId, 128, 'grad-html'),
    activeMasteryLanguageId: clampString(progress.activeMasteryLanguageId, 64, 'html'),
    activeMasteryTab: progress.activeMasteryTab === 'exam' ? 'exam' : 'video',
    selectedLanguageId:
      typeof progress.selectedLanguageId === 'string' && progress.selectedLanguageId.length > 0
        ? clampString(progress.selectedLanguageId, 64)
        : null,
    lastView: clampString(progress.lastView, 32, 'landing'),
    activeLessonTab: clampString(progress.activeLessonTab, 32, 'learn'),
    selectedGoalPath: clampString(progress.selectedGoalPath, 64, 'all'),
    completedBugHunts: sanitizeStringArray(progress.completedBugHunts, 100),
    completedMiniProjects: sanitizeStringArray(progress.completedMiniProjects, 100),
    completedSandboxTasks: sanitizeStringArray(progress.completedSandboxTasks, 100),
    flashcardReviews: sanitizeRecordMap(
      progress.flashcardReviews as unknown as Record<string, Record<string, unknown>>,
      300
    ),
    activeLabTab: clampString(progress.activeLabTab, 32, 'bughunt'),
    activeLabChallengeId:
      typeof progress.activeLabChallengeId === 'string' && progress.activeLabChallengeId.length > 0
        ? clampString(progress.activeLabChallengeId, 128)
        : null,
  };
}

export function mergeSnapshots(
  local: WorkspaceSnapshot,
  remote: RemoteWorkspaceDoc
): WorkspaceSnapshot {
  const rp = remote.progress;
  const lp = local.progress;

  const union = (a: string[] | undefined, b: string[] | undefined): string[] =>
    Array.from(new Set([...(a ?? []), ...(b ?? [])]));

  const maxNumberMap = (
    a: Record<string, number> | undefined,
    b: Record<string, number> | undefined
  ): Record<string, number> => {
    const out: Record<string, number> = { ...(b ?? {}) };
    for (const [k, v] of Object.entries(a ?? {})) {
      out[k] = Math.max(out[k] ?? 0, v);
    }
    return out;
  };

  const mergedProgress: WorkspaceProgressPayload = {
    completedLessons: union(lp.completedLessons, rp.completedLessons),
    completedTrackVideos: union(lp.completedTrackVideos, rp.completedTrackVideos),
    passedTrackExams: union(lp.passedTrackExams, rp.passedTrackExams),
    trackExamScores: maxNumberMap(lp.trackExamScores, rp.trackExamScores),
    completedProjects: union(lp.completedProjects, rp.completedProjects),
    readLessons: union(lp.readLessons, rp.readLessons),
    passedExercises: union(lp.passedExercises, rp.passedExercises),
    passedSubExercises: union(lp.passedSubExercises, rp.passedSubExercises),
    quizScores: maxNumberMap(lp.quizScores, rp.quizScores),
    completionDates: union(lp.completionDates, rp.completionDates).sort().reverse().slice(0, 3650),
    activeLessonId:
      (lp.completedLessons?.length ?? 0) >= (rp.completedLessons?.length ?? 0)
        ? lp.activeLessonId ?? rp.activeLessonId
        : rp.activeLessonId ?? lp.activeLessonId,
    activeProjectId: rp.activeProjectId ?? lp.activeProjectId,
    activeMasteryLanguageId: rp.activeMasteryLanguageId ?? lp.activeMasteryLanguageId,
    activeMasteryTab: rp.activeMasteryTab ?? lp.activeMasteryTab,
    selectedLanguageId:
      rp.selectedLanguageId !== undefined ? rp.selectedLanguageId : lp.selectedLanguageId,
    lastView: lp.lastView ?? rp.lastView,
    activeLessonTab: lp.activeLessonTab ?? rp.activeLessonTab,
    selectedGoalPath: rp.selectedGoalPath ?? lp.selectedGoalPath,
    completedBugHunts: union(lp.completedBugHunts, rp.completedBugHunts),
    completedMiniProjects: union(lp.completedMiniProjects, rp.completedMiniProjects),
    completedSandboxTasks: union(lp.completedSandboxTasks, rp.completedSandboxTasks),
    flashcardReviews: { ...(rp.flashcardReviews ?? {}), ...(lp.flashcardReviews ?? {}) },
    activeLabTab: rp.activeLabTab ?? lp.activeLabTab,
    activeLabChallengeId:
      rp.activeLabChallengeId ?? lp.activeLabChallengeId ?? undefined,
  };

  return {
    progress: mergedProgress,
    tokens: { ...(remote.tokens ?? {}), ...(local.tokens ?? {}) },
    achievements: { ...(remote.achievements ?? {}), ...(local.achievements ?? {}) },
  };
}

export async function fetchUserWorkspace(uid: string): Promise<RemoteWorkspaceDoc | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as RemoteWorkspaceDoc;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserWorkspace(params: {
  user: User;
  lang: Language;
  theme: Theme;
  snapshot: WorkspaceSnapshot;
  playgroundCode: PlaygroundStarter;
  existsInCloud: boolean;
}): Promise<void> {
  const { user, lang, theme, snapshot, playgroundCode, existsInCloud } = params;
  if (!user.emailVerified || !user.email) return;

  const path = `users/${user.uid}`;
  const cleanProgress = buildFirestoreProgressPayload(snapshot.progress);
  const cleanTokens = sanitizeRecordMap(
    snapshot.tokens as unknown as Record<string, Record<string, unknown>>,
    300,
    user.uid
  );
  const cleanAchievements = sanitizeRecordMap(
    snapshot.achievements as unknown as Record<string, Record<string, unknown>>,
    100,
    user.uid
  );
  const cleanPlayground: PlaygroundStarter = {
    html: clampString(playgroundCode.html, 40000),
    css: clampString(playgroundCode.css, 40000),
    js: clampString(playgroundCode.js, 40000),
  };
  const cleanVideoProgress = collectLocalVideoProgress();
  const displayName = clampString(
    user.displayName || user.email.split('@')[0] || 'Learner',
    120
  );
  const email = clampString(user.email, 254);

  try {
    const ref = doc(db, 'users', user.uid);
    if (!existsInCloud) {
      await setDoc(ref, {
        uid: user.uid,
        email,
        displayName,
        role: 'learner',
        lang,
        theme,
        progress: cleanProgress,
        tokens: cleanTokens,
        achievements: cleanAchievements,
        playgroundCode: cleanPlayground,
        videoProgress: cleanVideoProgress,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        email,
        displayName,
        lang,
        theme,
        progress: cleanProgress,
        tokens: cleanTokens,
        achievements: cleanAchievements,
        playgroundCode: cleanPlayground,
        videoProgress: cleanVideoProgress,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function fetchUserDrafts(uid: string): Promise<RemoteDraftDoc[]> {
  const path = `users/${uid}/drafts`;
  try {
    const q = query(collection(db, 'users', uid, 'drafts'), where('uid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as RemoteDraftDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function syncLocalDraftsToFirestore(uid: string): Promise<void> {
  const drafts = collectLocalDrafts();
  for (const draft of drafts) {
    const path = `users/${uid}/drafts/${draft.draftKey}`;
    try {
      const ref = doc(db, 'users', uid, 'drafts', draft.draftKey);
      const existing = await getDoc(ref);
      if (!existing.exists()) {
        await setDoc(ref, {
          uid,
          draftKey: draft.draftKey,
          kind: draft.kind,
          html: draft.code.html,
          css: draft.code.css,
          js: draft.code.js,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, {
          html: draft.code.html,
          css: draft.code.css,
          js: draft.code.js,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
}

export async function fetchAllWorkspacesForOwner(): Promise<RemoteWorkspaceDoc[]> {
  const path = 'users';
  try {
    const q = query(collection(db, 'users'), orderBy('updatedAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as RemoteWorkspaceDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchDraftsForOwner(targetUid: string): Promise<RemoteDraftDoc[]> {
  const path = `users/${targetUid}/drafts`;
  try {
    const snap = await getDocs(collection(db, 'users', targetUid, 'drafts'));
    return snap.docs.map((d) => d.data() as RemoteDraftDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function generateOwnerSecretKey(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(12);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  return `AH-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

export async function fetchAllOwnerKeysForAdmin(): Promise<Record<string, OwnerSecretKeyDoc>> {
  const path = 'ownerKeys';
  try {
    const q = query(collection(db, 'ownerKeys'), limit(300));
    const snap = await getDocs(q);
    const map: Record<string, OwnerSecretKeyDoc> = {};
    for (const d of snap.docs) {
      const data = d.data() as OwnerSecretKeyDoc;
      if (data?.uid) {
        map[data.uid] = data;
      }
    }
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveOwnerKeyForAdmin(
  uid: string,
  secretKey: string,
  exists: boolean
): Promise<void> {
  const path = `ownerKeys/${uid}`;
  try {
    const ref = doc(db, 'ownerKeys', uid);
    if (!exists) {
      await setDoc(ref, {
        uid,
        secretKey,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        secretKey,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      exists ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export function formatFirestoreTimestamp(ts: unknown, lang: Language): string {
  if (!ts) return '—';
  let date: Date | null = null;
  if (ts instanceof Timestamp) {
    date = ts.toDate();
  } else if (typeof ts === 'object' && ts !== null && 'seconds' in ts && typeof (ts as { seconds: unknown }).seconds === 'number') {
    date = new Date((ts as { seconds: number }).seconds * 1000);
  } else if (typeof ts === 'string') {
    const parsed = new Date(ts);
    if (!Number.isNaN(parsed.getTime())) date = parsed;
  }
  if (!date) return '—';
  return date.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
