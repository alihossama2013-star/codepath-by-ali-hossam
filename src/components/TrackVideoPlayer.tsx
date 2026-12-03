import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Code2,
  FolderKanban,
  Keyboard,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { TrackVideoSpec } from '../data/types';
import { EASE_SETTLE, SPRING_SNAPPY } from './MotionPrimitives';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  getPlaybackRate: () => number;
  setPlaybackRate: (rate: number) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
        onPlaybackRateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const BUCKET_SIZE_SEC = 5;
const MAX_ALLOWED_RATE = 1.5;
const REQUIRED_COVERAGE_RATIO = 0.9;
const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5] as const;

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingPrev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (existingPrev) {
        try {
          existingPrev();
        } catch {
          // Ignore callback errors
        }
      }
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API unavailable'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }

    window.setTimeout(() => {
      if (!window.YT?.Player) {
        ytApiPromise = null;
        reject(new Error('Timed out loading YouTube IFrame API'));
      }
    }, 15000);
  });

  return ytApiPromise;
}

function formatHms(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

interface StoredVideoProgress {
  maxVerifiedSec: number;
  buckets: number[];
}

function getStorageKey(languageId: string, versionLang: 'en' | 'ar'): string {
  return `codepath_video_prog_${languageId}_${versionLang}`;
}

function loadStoredProgress(languageId: string, versionLang: 'en' | 'ar'): StoredVideoProgress {
  if (typeof window === 'undefined') return { maxVerifiedSec: 0, buckets: [] };
  try {
    const raw = localStorage.getItem(getStorageKey(languageId, versionLang));
    if (!raw) return { maxVerifiedSec: 0, buckets: [] };
    const parsed = JSON.parse(raw) as Partial<StoredVideoProgress>;
    return {
      maxVerifiedSec:
        typeof parsed.maxVerifiedSec === 'number' && parsed.maxVerifiedSec >= 0
          ? parsed.maxVerifiedSec
          : 0,
      buckets: Array.isArray(parsed.buckets)
        ? parsed.buckets.filter((n): n is number => typeof n === 'number' && n >= 0)
        : [],
    };
  } catch {
    return { maxVerifiedSec: 0, buckets: [] };
  }
}

function saveStoredProgress(
  languageId: string,
  versionLang: 'en' | 'ar',
  data: StoredVideoProgress
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getStorageKey(languageId, versionLang), JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

interface TrackVideoPlayerProps {
  spec: TrackVideoSpec;
  isWatched: boolean;
  onVerifiedComplete: () => void;
}

export function TrackVideoPlayer({
  spec,
  isWatched,
  onVerifiedComplete,
}: TrackVideoPlayerProps) {
  const { lang, t, notifyCloudDirty } = useApp();
  const hostId = useId().replace(/:/g, '');
  const [videoLang, setVideoLang] = useState<'en' | 'ar'>(lang === 'ar' ? 'ar' : 'en');
  const activeVideo = videoLang === 'ar' ? spec.arVideo : spec.enVideo;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const [playerReady, setPlayerReady] = useState(false);
  const [playerError, setPlayerError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [durationSec, setDurationSec] = useState<number>(activeVideo.fallbackDurationSeconds);
  const [currentSec, setCurrentSec] = useState<number>(0);
  const [maxVerifiedSec, setMaxVerifiedSec] = useState<number>(0);
  const [watchedBucketCount, setWatchedBucketCount] = useState<number>(0);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);

  const bucketsRef = useRef<Set<number>>(new Set());
  const maxVerifiedRef = useRef<number>(0);
  const lastWallMsRef = useRef<number>(Date.now());
  const lastSaveMsRef = useRef<number>(0);
  const lastCloudSyncMsRef = useRef<number>(0);
  const videoCloudDirtyRef = useRef<boolean>(false);
  const rateRef = useRef<number>(1);
  const durationRef = useRef<number>(activeVideo.fallbackDurationSeconds);
  const completedRef = useRef<boolean>(isWatched);
  const onVerifiedCompleteRef = useRef(onVerifiedComplete);
  const notifyDirtyRef = useRef(notifyCloudDirty);
  onVerifiedCompleteRef.current = onVerifiedComplete;
  notifyDirtyRef.current = notifyCloudDirty;
  completedRef.current = isWatched;

  // Load saved progress whenever track or version switches
  useEffect(() => {
    const stored = loadStoredProgress(spec.languageId, videoLang);
    bucketsRef.current = new Set(stored.buckets);
    maxVerifiedRef.current = stored.maxVerifiedSec;
    setMaxVerifiedSec(stored.maxVerifiedSec);
    setCurrentSec(stored.maxVerifiedSec);
    setWatchedBucketCount(stored.buckets.length);
    setDurationSec(activeVideo.fallbackDurationSeconds);
    durationRef.current = activeVideo.fallbackDurationSeconds;
    setWarningMsg(null);
    setIsPlaying(false);
  }, [spec.languageId, videoLang, activeVideo.fallbackDurationSeconds]);

  const showTemporaryWarning = useCallback((msg: string) => {
    setWarningMsg(msg);
  }, []);

  useEffect(() => {
    if (!warningMsg) return;
    const id = window.setTimeout(() => setWarningMsg(null), 5000);
    return () => window.clearTimeout(id);
  }, [warningMsg]);

  // Track fullscreen transitions
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Initialize / mount YouTube IFrame Player
  useEffect(() => {
    let cancelled = false;
    setPlayerReady(false);
    setPlayerError(false);

    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
    }

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerHostRef.current) return;
        // Clear host DOM before YT replaces mount node
        playerHostRef.current.innerHTML = '';
        const mountEl = document.createElement('div');
        mountEl.id = `yt-player-${hostId}-${spec.languageId}-${videoLang}-${reloadNonce}`;
        mountEl.className = 'h-full w-full';
        playerHostRef.current.appendChild(mountEl);

        const initialResume = Math.max(0, Math.floor(maxVerifiedRef.current));

        const instance = new YT.Player(mountEl, {
          videoId: activeVideo.videoId,
          playerVars: {
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            start: initialResume,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              playerRef.current = ev.target;
              setPlayerReady(true);
              setIsMuted(ev.target.isMuted());
              const realDur = ev.target.getDuration();
              if (realDur && realDur > 60) {
                const floored = Math.floor(realDur);
                durationRef.current = floored;
                setDurationSec(floored);
              }
              if (initialResume > 2) {
                ev.target.seekTo(initialResume, true);
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const state = ev.data;
              if (state === 1) {
                lastWallMsRef.current = Date.now();
                setIsPlaying(true);
                const realDur = ev.target.getDuration();
                if (realDur && realDur > 60) {
                  const floored = Math.floor(realDur);
                  durationRef.current = floored;
                  setDurationSec(floored);
                }
              } else {
                setIsPlaying(false);
                if (state === 2 && videoCloudDirtyRef.current) {
                  saveStoredProgress(spec.languageId, videoLang, {
                    maxVerifiedSec: maxVerifiedRef.current,
                    buckets: Array.from(bucketsRef.current),
                  });
                  lastCloudSyncMsRef.current = Date.now();
                  videoCloudDirtyRef.current = false;
                  notifyDirtyRef.current();
                }
              }

              // Handle natural end
              if (state === 0) {
                const dur = durationRef.current;
                const totalBuckets = Math.max(1, Math.floor(dur / BUCKET_SIZE_SEC));
                const coverage = bucketsRef.current.size / totalBuckets;
                if (maxVerifiedRef.current >= dur - 20 && coverage >= REQUIRED_COVERAGE_RATIO) {
                  if (!completedRef.current) {
                    completedRef.current = true;
                    onVerifiedCompleteRef.current();
                  }
                } else {
                  // Prevent premature ended event exploit
                  ev.target.seekTo(maxVerifiedRef.current, true);
                  showTemporaryWarning(t.trackMastery.antiSkipWarningForward);
                }
              }
            },
            onPlaybackRateChange: (ev) => {
              if (cancelled) return;
              if (ev.data > MAX_ALLOWED_RATE) {
                ev.target.setPlaybackRate(MAX_ALLOWED_RATE);
                rateRef.current = MAX_ALLOWED_RATE;
                setPlaybackRate(MAX_ALLOWED_RATE);
                showTemporaryWarning(t.trackMastery.antiSkipWarningSpeed);
              } else {
                rateRef.current = ev.data;
                setPlaybackRate(ev.data);
              }
            },
            onError: () => {
              if (!cancelled) setPlayerError(true);
            },
          },
        });

        playerRef.current = instance;
      })
      .catch(() => {
        if (!cancelled) setPlayerError(true);
      });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
    };
  }, [
    activeVideo.videoId,
    hostId,
    reloadNonce,
    spec.languageId,
    videoLang,
    showTemporaryWarning,
    t.trackMastery.antiSkipWarningForward,
    t.trackMastery.antiSkipWarningSpeed,
  ]);

  // Strict 250ms Watchdog & Bucket Verification Loop
  useEffect(() => {
    if (!playerReady) return;
    const intervalId = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;

      let state = -1;
      let cur = 0;
      let realRate = 1;
      try {
        state = player.getPlayerState();
        cur = player.getCurrentTime();
        realRate = player.getPlaybackRate();
        const dur = player.getDuration();
        if (dur && dur > 60 && Math.abs(dur - durationRef.current) > 3) {
          const floored = Math.floor(dur);
          durationRef.current = floored;
          setDurationSec(floored);
        }
      } catch {
        return;
      }

      if (realRate > MAX_ALLOWED_RATE) {
        try {
          player.setPlaybackRate(MAX_ALLOWED_RATE);
        } catch {
          // Ignore
        }
        rateRef.current = MAX_ALLOWED_RATE;
        setPlaybackRate(MAX_ALLOWED_RATE);
        showTemporaryWarning(t.trackMastery.antiSkipWarningSpeed);
      }

      const now = Date.now();
      const dtWall = Math.min(2.0, Math.max(0, (now - lastWallMsRef.current) / 1000));
      lastWallMsRef.current = now;

      if (state === 1) {
        const allowedJump = Math.max(3.5, dtWall * Math.min(realRate, MAX_ALLOWED_RATE) + 2.5);
        if (cur > maxVerifiedRef.current + allowedJump) {
          // Forward jump detected — snap back immediately
          try {
            player.seekTo(maxVerifiedRef.current, true);
          } catch {
            // Ignore
          }
          setCurrentSec(maxVerifiedRef.current);
          showTemporaryWarning(t.trackMastery.antiSkipWarningForward);
          return;
        }

        // Valid continuous playback
        setCurrentSec(cur);
        if (cur > maxVerifiedRef.current) {
          maxVerifiedRef.current = cur;
          setMaxVerifiedSec(cur);
        }
        const bucketIdx = Math.floor(cur / BUCKET_SIZE_SEC);
        if (!bucketsRef.current.has(bucketIdx)) {
          bucketsRef.current.add(bucketIdx);
          setWatchedBucketCount(bucketsRef.current.size);
        }

        if (now - lastSaveMsRef.current > 3000) {
          lastSaveMsRef.current = now;
          saveStoredProgress(spec.languageId, videoLang, {
            maxVerifiedSec: maxVerifiedRef.current,
            buckets: Array.from(bucketsRef.current),
          });
          videoCloudDirtyRef.current = true;
          if (now - lastCloudSyncMsRef.current > 15000) {
            lastCloudSyncMsRef.current = now;
            videoCloudDirtyRef.current = false;
            notifyDirtyRef.current();
          }
        }

        const dur = durationRef.current;
        const totalBuckets = Math.max(1, Math.floor(dur / BUCKET_SIZE_SEC));
        const coverage = bucketsRef.current.size / totalBuckets;
        if (
          !completedRef.current &&
          dur > 60 &&
          cur >= dur - 12 &&
          coverage >= REQUIRED_COVERAGE_RATIO
        ) {
          completedRef.current = true;
          saveStoredProgress(spec.languageId, videoLang, {
            maxVerifiedSec: dur,
            buckets: Array.from(bucketsRef.current),
          });
          videoCloudDirtyRef.current = false;
          notifyDirtyRef.current();
          onVerifiedCompleteRef.current();
        }
      }
    }, 250);

    return () => {
      window.clearInterval(intervalId);
      if (videoCloudDirtyRef.current) {
        saveStoredProgress(spec.languageId, videoLang, {
          maxVerifiedSec: maxVerifiedRef.current,
          buckets: Array.from(bucketsRef.current),
        });
        videoCloudDirtyRef.current = false;
        notifyDirtyRef.current();
      }
    };
  }, [
    playerReady,
    spec.languageId,
    videoLang,
    showTemporaryWarning,
    t.trackMastery.antiSkipWarningForward,
    t.trackMastery.antiSkipWarningSpeed,
  ]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      lastWallMsRef.current = Date.now();
      player.playVideo();
    }
  };

  const rewind10 = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    const target = Math.max(0, currentSec - 10);
    player.seekTo(target, true);
    setCurrentSec(target);
  };

  const handleSpeedChange = (rate: number) => {
    const player = playerRef.current;
    const clamped = Math.min(rate, MAX_ALLOWED_RATE);
    rateRef.current = clamped;
    setPlaybackRate(clamped);
    if (player && playerReady) {
      player.setPlaybackRate(clamped);
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const toggleFullscreen = async () => {
    if (!wrapperRef.current) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await wrapperRef.current.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const player = playerRef.current;
    if (!player || !playerReady || durationSec <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rawRatio = (e.clientX - rect.left) / rect.width;
    const ratio = lang === 'ar' ? 1 - rawRatio : rawRatio;
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const targetSec = clampedRatio * durationSec;

    if (targetSec <= maxVerifiedRef.current + 1) {
      player.seekTo(targetSec, true);
      setCurrentSec(targetSec);
    } else {
      showTemporaryWarning(t.trackMastery.antiSkipWarningForward);
    }
  };

  const totalBuckets = Math.max(1, Math.floor(durationSec / BUCKET_SIZE_SEC));
  const verifiedPercent = isWatched
    ? 100
    : Math.min(100, Math.round((watchedBucketCount / totalBuckets) * 100));
  const currentPercent = durationSec > 0 ? Math.min(100, (currentSec / durationSec) * 100) : 0;
  const frontierPercent =
    durationSec > 0 ? Math.min(100, (maxVerifiedSec / durationSec) * 100) : 0;
  const remainingSec = Math.max(0, durationSec - maxVerifiedSec);

  const coveragePoints = useMemo(
    () => spec.trackCoveragePoints[lang],
    [spec.trackCoveragePoints, lang]
  );
  const vsSteps = useMemo(() => spec.vsCodeWorkflowSteps[lang], [spec.vsCodeWorkflowSteps, lang]);

  return (
    <div className="space-y-8">
      {/* Course Language Selector & Badges */}
      <div className="rounded border border-[#E7E7E7] bg-[#F5F5F5] p-5 sm:p-6 dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#777777] uppercase dark:text-[#A3A3A3]">
              {t.trackMastery.videoLanguageLabel}
            </p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-[#111111] dark:text-white">
              {activeVideo.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-[#555555] dark:text-[#A3A3A3]">
              {t.trackMastery.creatorLabel}: <span className="font-medium text-[#111111] dark:text-white">{activeVideo.creator}</span>
              {' · '}
              <span className="font-mono tabular-nums">{t.trackMastery.durationAtLeast3h} ({formatHms(durationSec)})</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setVideoLang('en')}
              className={`inline-flex h-9 items-center rounded border px-3.5 text-xs font-medium transition-colors ${
                videoLang === 'en'
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:border-white'
              }`}
            >
              {t.trackMastery.videoLangEn}
            </button>
            <button
              type="button"
              onClick={() => setVideoLang('ar')}
              className={`inline-flex h-9 items-center rounded border px-3.5 text-xs font-medium transition-colors ${
                videoLang === 'ar'
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#111111] hover:border-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white dark:hover:border-white'
              }`}
            >
              {t.trackMastery.videoLangAr}
            </button>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#333333] dark:text-[#D4D4D4]">
          {activeVideo.summary[lang]}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E7E7E7] pt-3 text-xs text-[#555555] dark:border-[#262626] dark:text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#111111] dark:text-white">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {t.trackMastery.inSiteOnlyBadge}
          </span>
          <span aria-hidden="true">·</span>
          <span>{t.trackMastery.antiSkipBadge}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#111111] dark:text-white">
            {t.trackMastery.watchedProgressLabel}: {verifiedPercent}%
          </span>
        </div>
      </div>

      {/* Embedded Anti-Skip Player Shell */}
      <div
        ref={wrapperRef}
        className="overflow-hidden rounded border border-[#111111] bg-[#111111] dark:border-[#333333]"
      >
        {/* 16:9 Stage with Anti-Skip Pointer Shield */}
        <div className="relative aspect-video w-full bg-black">
          <div ref={playerHostRef} className="h-full w-full" />

          {/* Protective transparent shield: blocks native YouTube timeline scrubbing, right-click & outbound jump cards while enabling Play/Pause click */}
          {playerReady && !playerError && (
            <button
              type="button"
              onClick={togglePlay}
              onContextMenu={(e) => e.preventDefault()}
              aria-label={isPlaying ? t.trackMastery.pauseBtn : t.trackMastery.playBtn}
              className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-transparent focus:outline-none"
            >
              {!isPlaying && (
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[#111111]/85 text-white shadow-lg transition-transform hover:scale-105">
                  <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
                </span>
              )}
            </button>
          )}

          {/* Loading Overlay */}
          {!playerReady && !playerError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#111111] text-xs text-[#CCCCCC]">
              <span className="font-mono">{t.trackMastery.playerLoading}</span>
            </div>
          )}

          {/* Error Fallback */}
          {playerError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#111111] p-6 text-center text-white">
              <AlertTriangle className="h-6 w-6 text-[#CCCCCC]" aria-hidden="true" />
              <h3 className="text-sm font-semibold">{t.trackMastery.playerErrorTitle}</h3>
              <p className="max-w-md text-xs leading-relaxed text-[#A3A3A3]">
                {t.trackMastery.playerErrorDesc}
              </p>
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="inline-flex h-9 items-center gap-1.5 rounded bg-white px-4 text-xs font-medium text-[#111111] hover:bg-[#E7E7E7]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.trackMastery.reloadPlayerBtn}</span>
              </button>
            </div>
          )}
        </div>

        {/* Anti-Skip Warning Banner */}
        <AnimatePresence>
          {warningMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="border-t border-[#333333] bg-[#1F1F1F] px-4 py-2.5 text-xs text-white"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{warningMsg}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom CodePath Anti-Skip Transport Controls */}
        <div className="border-t border-[#262626] bg-[#141414] px-4 py-3 text-white">
          {/* Custom Progress Track (Backward seek allowed; forward seek blocked!) */}
          <div
            role="slider"
            tabIndex={0}
            aria-label={t.trackMastery.watchedProgressLabel}
            aria-valuemin={0}
            aria-valuemax={durationSec}
            aria-valuenow={Math.floor(currentSec)}
            onClick={handleProgressBarClick}
            className="group relative mb-3 h-2.5 w-full cursor-pointer overflow-hidden rounded-full bg-[#2A2A2A]"
          >
            {/* Verified Unlocked Frontier */}
            <div
              className="absolute inset-y-0 start-0 bg-[#525252] transition-[width] duration-150"
              style={{ width: `${frontierPercent}%` }}
            />
            {/* Current Playhead */}
            <div
              className="absolute inset-y-0 start-0 bg-white transition-[width] duration-150"
              style={{ width: `${currentPercent}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left Transport Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!playerReady || playerError}
                onClick={togglePlay}
                className="inline-flex h-8 items-center gap-1.5 rounded bg-white px-3 text-xs font-medium text-[#111111] transition-colors hover:bg-[#E7E7E7] disabled:opacity-40"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.trackMastery.pauseBtn}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.trackMastery.playBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={!playerReady || playerError}
                onClick={rewind10}
                className="inline-flex h-8 items-center gap-1 rounded border border-[#333333] bg-[#191919] px-2.5 text-xs text-white transition-colors hover:border-white disabled:opacity-40"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{t.trackMastery.rewind10Btn}</span>
              </button>

              <span className="code-ltr px-2 font-mono text-xs text-[#CCCCCC] tabular-nums">
                {formatHms(currentSec)} / {formatHms(durationSec)}
              </span>
            </div>

            {/* Right Telemetry, Speed & Volume */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden font-mono text-[11px] text-[#A3A3A3] tabular-nums sm:inline">
                {t.trackMastery.remainingLabel}: {formatHms(remainingSec)}
              </span>

              <div className="flex items-center gap-1 rounded border border-[#333333] bg-[#191919] p-0.5">
                {SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    disabled={!playerReady || playerError}
                    onClick={() => handleSpeedChange(rate)}
                    className={`rounded px-2 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                      playbackRate === rate
                        ? 'bg-white text-[#111111] font-semibold'
                        : 'text-[#CCCCCC] hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={!playerReady || playerError}
                onClick={toggleMute}
                aria-label={isMuted ? t.trackMastery.unmuteBtn : t.trackMastery.muteBtn}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#333333] bg-[#191919] text-white hover:border-white disabled:opacity-40"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={t.trackMastery.fullscreenBtn}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#333333] bg-[#191919] text-white hover:border-white"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Progress Bar Summary */}
      <div className="rounded border border-[#E7E7E7] bg-white p-5 dark:border-[#262626] dark:bg-[#191919]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#111111] dark:text-white">
            {t.trackMastery.watchedProgressLabel} ({t.trackMastery.frontierLabel}: {formatHms(maxVerifiedSec)})
          </span>
          <span className="font-mono font-semibold tabular-nums text-[#111111] dark:text-white">
            {verifiedPercent}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F5F5F5] dark:bg-[#262626]">
          <motion.div
            className="h-full bg-[#111111] dark:bg-white"
            initial={{ width: '0%' }}
            animate={{ width: `${verifiedPercent}%` }}
            transition={SPRING_SNAPPY}
          />
        </div>
      </div>

      {/* Track Knowledge Coverage + VS Code Mastery Blueprint */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Track Coverage Summary */}
        <section className="rounded border border-[#E7E7E7] bg-white p-6 dark:border-[#262626] dark:bg-[#191919]">
          <div className="flex items-center gap-2 border-b border-[#E7E7E7] pb-3 dark:border-[#262626]">
            <FolderKanban className="h-4 w-4 text-[#111111] dark:text-white" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#111111] dark:text-white">
              {t.trackMastery.trackRecapHeading}
            </h3>
          </div>
          <ul className="mt-4 space-y-3">
            {coveragePoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#333333] dark:text-[#D4D4D4]"
              >
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#777777] tabular-nums dark:text-[#A3A3A3]">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* VS Code Guide Card */}
        <section className="rounded border border-[#E7E7E7] bg-white p-6 dark:border-[#262626] dark:bg-[#191919]">
          <div className="flex items-center gap-2 border-b border-[#E7E7E7] pb-3 dark:border-[#262626]">
            <Code2 className="h-4 w-4 text-[#111111] dark:text-white" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#111111] dark:text-white">
              {t.trackMastery.vsCodeGuideHeading}
            </h3>
          </div>

          <h4 className="mt-4 text-xs font-semibold tracking-wide text-[#777777] uppercase dark:text-[#A3A3A3]">
            {t.trackMastery.vsCodeStepsTitle}
          </h4>
          <ul className="mt-2.5 space-y-2.5">
            {vsSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#333333] dark:text-[#D4D4D4]"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111] dark:text-white" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#777777] uppercase dark:text-[#A3A3A3]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.trackMastery.vsCodeExtensionsTitle}</span>
          </h4>
          <div className="mt-2.5 space-y-2">
            {spec.vsCodeExtensions.map((ext) => (
              <div
                key={ext.id}
                className="rounded border border-[#E7E7E7] bg-[#F5F5F5] px-3 py-2 dark:border-[#262626] dark:bg-[#141414]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111111] dark:text-white">
                    {ext.name}
                  </span>
                  <span className="code-ltr font-mono text-[10px] text-[#777777] dark:text-[#A3A3A3]">
                    {ext.id}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#555555] dark:text-[#A3A3A3]">
                  {ext.purpose[lang]}
                </p>
              </div>
            ))}
          </div>

          <h4 className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#777777] uppercase dark:text-[#A3A3A3]">
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.trackMastery.vsCodeShortcutsTitle}</span>
          </h4>
          <div className="mt-2.5 space-y-2">
            {spec.vsCodeShortcuts.map((sc) => (
              <div
                key={sc.keys}
                className="flex flex-col justify-between gap-1.5 rounded border border-[#E7E7E7] px-3 py-2 sm:flex-row sm:items-center dark:border-[#262626]"
              >
                <span className="text-xs text-[#333333] dark:text-[#D4D4D4]">
                  {sc.action[lang]}
                </span>
                <kbd className="code-ltr shrink-0 self-start rounded border border-[#E7E7E7] bg-[#F5F5F5] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#111111] sm:self-auto dark:border-[#333333] dark:bg-[#141414] dark:text-white">
                  {sc.keys}
                </kbd>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
