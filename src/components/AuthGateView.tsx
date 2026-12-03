import { useEffect, useRef, useState } from 'react';
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
import { Globe, Lock, LogOut, Moon, RefreshCw, ShieldCheck, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { auth, googleProvider } from '../lib/firebase';
import { EASE_SETTLE } from './MotionPrimitives';

export function AuthGateView() {
  const { t, toggleLang, theme, toggleTheme, user, signOutUser, refreshAuthUser } = useApp();

  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [blockedOAuthUrl, setBlockedOAuthUrl] = useState<string | null>(null);
  const popupWatcherRef = useRef<number | null>(null);
  const customOAuthRef = useRef<{ configured: boolean; url?: string; fetchedAt: number } | null>(
    null
  );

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
        } catch (err) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code: unknown }).code)
              : '';
          if (code === 'auth/invalid-credential') {
            try {
              await signInWithPopup(auth, googleProvider);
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
  }, []);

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
    } catch (err) {
      handleAuthError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111] dark:bg-[#111111] dark:text-white">
      {/* Compact Gate Header */}
      <header className="border-b border-[#E7E7E7] bg-white dark:border-[#262626] dark:bg-[#111111]">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="text-lg font-bold tracking-tight text-[#111111] dark:text-white">
            {t.brand}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.language.label}
              className="inline-flex h-9 items-center gap-1.5 rounded border border-[#E7E7E7] px-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5] dark:border-[#2A2A2A] dark:text-white dark:hover:bg-[#191919]"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.language.switchTo}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.theme.toggleLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E7E7E7] text-[#111111] transition-colors hover:bg-[#F5F5F5] dark:border-[#2A2A2A] dark:text-white dark:hover:bg-[#191919]"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Google Sign-In Gate */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE_SETTLE }}
          className="w-full max-w-md overflow-hidden rounded border border-[#E7E7E7] bg-white shadow-sm dark:border-[#262626] dark:bg-[#191919]"
        >
          <div className="border-b border-[#E7E7E7] px-6 py-5 dark:border-[#262626]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777] dark:text-[#A3A3A3]">
              CodePath · {t.auth.cloudSectionTitle}
            </p>
            <h1 className="mt-1.5 text-xl font-bold tracking-tight text-[#111111] dark:text-white">
              {user && !user.emailVerified ? t.auth.verifyTitle : t.auth.modalTitleSignIn}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#777777] dark:text-[#A3A3A3]">
              {user && !user.emailVerified ? t.auth.verifyDesc : t.auth.modalSubtitle}
            </p>
          </div>

          <div className="p-6">
            {user && !user.emailVerified ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded border border-[#E7E7E7] bg-[#F5F5F5] p-3.5 dark:border-[#262626] dark:bg-[#141414]">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-[#111111] dark:text-white"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-xs font-semibold text-[#111111] dark:text-white">
                      {user.email}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#777777] dark:text-[#A3A3A3]">
                      {t.auth.syncUnverified}
                    </p>
                  </div>
                </div>

                {errorMsg && (
                  <p
                    dir="ltr"
                    className="rounded border border-[#111111] bg-[#F5F5F5] px-3 py-2 text-xs text-[#111111] dark:border-white dark:bg-[#141414] dark:text-white"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleCheckVerification}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded border border-[#E7E7E7] px-4 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#F5F5F5] disabled:opacity-50 dark:border-[#333333] dark:text-white dark:hover:bg-[#141414]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.auth.refreshVerifyBtn}</span>
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void signOutUser()}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2B2B2B] disabled:opacity-50 dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.auth.signOutBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2.5 text-xs text-[#555555] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.auth.guestNote}</span>
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleGoogleSignIn}
                  className="flex h-11 w-full items-center justify-center gap-2.5 rounded bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2B2B2B] disabled:opacity-50 dark:bg-white dark:text-[#111111] dark:hover:bg-[#E7E7E7]"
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

                <p className="border-t border-[#E7E7E7] pt-3 text-center text-[11px] leading-relaxed text-[#777777] dark:border-[#262626] dark:text-[#A3A3A3]">
                  {t.auth.cloudSectionDesc}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
