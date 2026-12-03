import { useEffect, useRef, useState } from 'react';
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
import {
  Check,
  Database,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { auth, googleProvider } from '../lib/firebase';
import { EASE_SETTLE } from './MotionPrimitives';

export function AuthModal() {
  const {
    t,
    user,
    isOwnerAdmin,
    cloudSyncState,
    authModalOpen,
    setAuthModalOpen,
    setOwnerVaultOpen,
    signOutUser,
    syncNow,
    refreshAuthUser,
  } = useApp();

  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [blockedOAuthUrl, setBlockedOAuthUrl] = useState<string | null>(null);
  const popupWatcherRef = useRef<number | null>(null);
  const customOAuthRef = useRef<{ configured: boolean; url?: string; fetchedAt: number } | null>(
    null
  );

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAuthModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, setAuthModalOpen]);

  const clearFeedback = () => {
    setErrorMsg(null);
    setBlockedOAuthUrl(null);
  };

  const handleAuthError = (err: unknown) => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code: unknown }).code)
        : '';
    if (code === 'auth/popup-closed-by-user') {
      setErrorMsg(null);
      return;
    }
    if (code === 'auth/unauthorized-domain') {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      setErrorMsg(
        `Authorize domain "${host}" in Firebase Console -> Authentication -> Settings -> Authorized domains.`
      );
      return;
    }
    const rawMsg = err instanceof Error ? err.message : String(err);
    setErrorMsg(rawMsg.replace(/^Firebase:\s*/i, ''));
  };

  useEffect(() => {
    const handleOAuthMessage = async (event: MessageEvent) => {
      const origin = event.origin;
      if (
        origin !== window.location.origin &&
        !origin.endsWith('.run.app') &&
        !origin.endsWith('.vercel.app') &&
        !origin.includes('localhost')
      ) {
        return;
      }
      if (event.data?.type === 'GOOGLE_OAUTH_SUCCESS' && typeof event.data.idToken === 'string') {
        if (popupWatcherRef.current !== null) {
          window.clearInterval(popupWatcherRef.current);
          popupWatcherRef.current = null;
        }
        setBusy(true);
        setBlockedOAuthUrl(null);
        setErrorMsg(null);
        try {
          const credential = GoogleAuthProvider.credential(event.data.idToken);
          await signInWithCredential(auth, credential);
          setAuthModalOpen(false);
        } catch (err) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code: unknown }).code)
              : '';
          if (code === 'auth/invalid-credential') {
            try {
              await signInWithPopup(auth, googleProvider);
              setAuthModalOpen(false);
              return;
            } catch (fallbackErr) {
              handleAuthError(fallbackErr);
              return;
            }
          }
          handleAuthError(err);
        } finally {
          setBusy(false);
        }
      } else if (event.data?.type === 'GOOGLE_OAUTH_ERROR') {
        if (popupWatcherRef.current !== null) {
          window.clearInterval(popupWatcherRef.current);
          popupWatcherRef.current = null;
        }
        setBusy(false);
        if (event.data.error !== 'access_denied') {
          setErrorMsg(String(event.data.error || 'Google sign-in failed.'));
        }
      }
    };

    window.addEventListener('message', handleOAuthMessage);

    let cancelled = false;
    fetch(`/api/auth/google/url?origin=${encodeURIComponent(window.location.origin)}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ configured?: boolean; url?: string }>) : null))
      .then((data) => {
        if (!cancelled && data) {
          customOAuthRef.current = {
            configured: Boolean(data.configured),
            url: data.url,
            fetchedAt: Date.now(),
          };
        }
      })
      .catch(() => {
        // Ignore prefetch error; falls back directly to Firebase Google Sign-In
      });

    return () => {
      cancelled = true;
      window.removeEventListener('message', handleOAuthMessage);
      if (popupWatcherRef.current !== null) {
        window.clearInterval(popupWatcherRef.current);
        popupWatcherRef.current = null;
      }
    };
  }, [setAuthModalOpen]);

  const handleGoogleSignIn = async () => {
    clearFeedback();
    setBusy(true);
    let keepBusyForPopup = false;
    try {
      const cachedOAuth = customOAuthRef.current;
      const isFreshCustomOAuth =
        cachedOAuth &&
        cachedOAuth.configured &&
        cachedOAuth.url &&
        Date.now() - cachedOAuth.fetchedAt < 8 * 60 * 1000;

      if (isFreshCustomOAuth && cachedOAuth.url) {
        const popup = window.open(cachedOAuth.url, 'google_oauth_popup', 'width=520,height=680');
        if (!popup) {
          setBlockedOAuthUrl(cachedOAuth.url);
        } else {
          keepBusyForPopup = true;
          if (popupWatcherRef.current !== null) {
            window.clearInterval(popupWatcherRef.current);
          }
          popupWatcherRef.current = window.setInterval(() => {
            if (popup.closed) {
              if (popupWatcherRef.current !== null) {
                window.clearInterval(popupWatcherRef.current);
                popupWatcherRef.current = null;
              }
              setBusy(false);
            }
          }, 400);
        }
        return;
      }

      try {
        await signInWithPopup(auth, googleProvider);
        setAuthModalOpen(false);
      } catch (popupErr) {
        const popupCode =
          typeof popupErr === 'object' && popupErr !== null && 'code' in popupErr
            ? String((popupErr as { code: unknown }).code)
            : '';
        if (popupCode === 'auth/popup-blocked' && window.self === window.top) {
          await signInWithRedirect(auth, googleProvider);
          return;
        }
        throw popupErr;
      }
    } catch (err) {
      handleAuthError(err);
    } finally {
      if (!keepBusyForPopup) {
        setBusy(false);
      }
    }
  };

  const handleCheckVerification = async () => {
    clearFeedback();
    setBusy(true);
    try {
      await refreshAuthUser();
      if (auth.currentUser?.emailVerified) {
        setAuthModalOpen(false);
      }
    } catch (err) {
      handleAuthError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setAuthModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.auth.cloudSectionTitle}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded border border-[#E7E7E7] bg-white shadow-xl dark:border-[#262626] dark:bg-[#191919]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E7E7] px-6 py-5 dark:border-[#262626]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777] dark:text-[#A3A3A3]">
                  CodePath · Firebase
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#111111] dark:text-white">
                  {user ? t.auth.accountBtn : t.auth.modalTitleSignIn}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
                  {user ? t.auth.cloudSectionDesc : t.auth.modalSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label={t.dashboard.cancelBtn}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#E7E7E7] text-[#777777] hover:text-[#111111] dark:border-[#333333] dark:text-[#A3A3A3] dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              {user ? (
                <div className="space-y-4">
                  {/* Signed-in profile summary */}
                  <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-4 dark:border-[#262626] dark:bg-[#141414]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#E7E7E7] bg-white text-[#111111] dark:border-[#333333] dark:bg-[#191919] dark:text-white">
                        {isOwnerAdmin ? (
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <UserIcon className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#111111] dark:text-white">
                          {user.displayName || user.email}
                        </p>
                        <p className="truncate font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E7E7] pt-3 text-xs dark:border-[#262626]">
                      <span className="text-[#777777] dark:text-[#A3A3A3]">
                        {t.auth.syncStatusLabel}:
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#111111] dark:text-white">
                        {cloudSyncState === 'synced' && <Check className="h-3.5 w-3.5" />}
                        {cloudSyncState === 'synced'
                          ? t.auth.syncSynced
                          : cloudSyncState === 'syncing'
                            ? t.auth.syncSyncing
                            : cloudSyncState === 'unverified'
                              ? t.auth.syncUnverified
                              : cloudSyncState === 'error'
                                ? t.auth.syncError
                                : t.auth.syncGuest}
                      </span>
                    </div>
                  </div>

                  {!user.emailVerified && (
                    <div className="space-y-3 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-4 dark:border-[#333333] dark:bg-[#141414]">
                      <p className="text-xs font-semibold text-[#111111] dark:text-white">
                        {t.auth.verifyTitle}
                      </p>
                      <p className="text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
                        {t.auth.verifyDesc}
                      </p>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleCheckVerification}
                        className="inline-flex h-8 items-center gap-1.5 rounded bg-[#111111] px-3 text-xs font-medium text-white hover:bg-[#2B2B2B] disabled:opacity-50 dark:bg-white dark:text-[#111111]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.auth.refreshVerifyBtn}</span>
                      </button>
                    </div>
                  )}

                  {errorMsg && (
                    <p
                      dir="ltr"
                      className="rounded border border-[#111111] bg-[#F5F5F5] px-3 py-2 text-xs text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {user.emailVerified && (
                      <button
                        type="button"
                        disabled={busy || cloudSyncState === 'syncing'}
                        onClick={() => void syncNow()}
                        className="inline-flex h-9 items-center gap-1.5 rounded border border-[#E7E7E7] px-3.5 text-xs font-medium text-[#111111] hover:border-[#111111] disabled:opacity-50 dark:border-[#333333] dark:text-white dark:hover:border-white"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.auth.syncNowBtn}</span>
                      </button>
                    )}

                    {isOwnerAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setAuthModalOpen(false);
                          setOwnerVaultOpen(true);
                        }}
                        className="inline-flex h-9 items-center gap-1.5 rounded bg-[#111111] px-3.5 text-xs font-medium text-white hover:bg-[#2B2B2B] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                      >
                        <Database className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.auth.openOwnerVaultBtn}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        void signOutUser();
                        setAuthModalOpen(false);
                      }}
                      className="ms-auto inline-flex h-9 items-center gap-1.5 rounded border border-[#E7E7E7] px-3.5 text-xs font-medium text-[#777777] hover:border-[#111111] hover:text-[#111111] dark:border-[#333333] dark:text-[#A3A3A3] dark:hover:border-white dark:hover:text-white"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.auth.signOutBtn}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 text-xs text-[#777777] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.auth.guestNote}</span>
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleGoogleSignIn}
                    className="flex h-10 w-full items-center justify-center gap-2.5 rounded bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2B2B2B] disabled:opacity-50 dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                      />
                    </svg>
                    <span>{t.auth.googleBtn}</span>
                  </button>

                  {blockedOAuthUrl && (
                    <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3 text-xs dark:border-[#333333] dark:bg-[#141414]">
                      <a
                        href={blockedOAuthUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#111111] underline dark:text-white"
                      >
                        {t.auth.googleBtn} →
                      </a>
                    </div>
                  )}

                  {errorMsg && (
                    <p
                      dir="ltr"
                      className="rounded border border-[#111111] bg-[#F5F5F5] px-3 py-2 text-xs text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white"
                    >
                      {errorMsg}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
