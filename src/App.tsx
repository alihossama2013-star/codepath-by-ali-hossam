import { lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { PageReveal } from './components/MotionPrimitives';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthModal } from './components/AuthModal';
import { AuthGateView } from './components/AuthGateView';
import { OwnerVaultModal } from './components/OwnerVaultModal';

const LandingView = lazy(() =>
  import('./components/LandingView').then((m) => ({ default: m.LandingView }))
);
const RoadmapView = lazy(() =>
  import('./components/RoadmapView').then((m) => ({ default: m.RoadmapView }))
);
const LessonView = lazy(() =>
  import('./components/LessonView').then((m) => ({ default: m.LessonView }))
);
const PlaygroundView = lazy(() =>
  import('./components/PlaygroundView').then((m) => ({ default: m.PlaygroundView }))
);
const PracticeLabView = lazy(() =>
  import('./components/PracticeLabView').then((m) => ({ default: m.PracticeLabView }))
);
const DashboardView = lazy(() =>
  import('./components/DashboardView').then((m) => ({ default: m.DashboardView }))
);
const GraduationProjectView = lazy(() =>
  import('./components/GraduationProjectView').then((m) => ({
    default: m.GraduationProjectView,
  }))
);
const TrackMasteryView = lazy(() =>
  import('./components/TrackMasteryView').then((m) => ({
    default: m.TrackMasteryView,
  }))
);

function ViewFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="font-mono text-xs text-[#777777] dark:text-[#A3A3A3]">CodePath...</span>
    </div>
  );
}

function AppShell() {
  const { view, t, authReady, user, cloudInitialLoaded, isOwnerAdmin, ownerVaultOpen } = useApp();

  if (!authReady || (user && user.emailVerified && !cloudInitialLoaded)) {
    return (
      <div className="flex min-h-screen flex-col bg-white text-[#111111] transition-colors duration-150 dark:bg-[#111111] dark:text-white">
        <main className="flex flex-1 items-center justify-center">
          <ViewFallback />
        </main>
      </div>
    );
  }

  if (!user || !user.emailVerified) {
    return (
      <div className="flex min-h-screen flex-col bg-white text-[#111111] transition-colors duration-150 dark:bg-[#111111] dark:text-white">
        <AuthGateView />
      </div>
    );
  }

  const showingOwnerVaultPage = isOwnerAdmin && ownerVaultOpen;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111] transition-colors duration-150 dark:bg-[#111111] dark:text-white">
      <Navbar />

      {showingOwnerVaultPage ? (
        <main className="flex flex-1 flex-col">
          <OwnerVaultModal />
        </main>
      ) : (
        <>
          <main className="flex-1">
            <Suspense fallback={<ViewFallback />}>
              <AnimatePresence mode="wait">
                <PageReveal key={view}>
                  {view === 'landing' && <LandingView />}
                  {view === 'roadmap' && <RoadmapView />}
                  {view === 'lesson' && <LessonView />}
                  {view === 'graduation' && <GraduationProjectView />}
                  {view === 'track-mastery' && <TrackMasteryView />}
                  {view === 'playground' && <PlaygroundView />}
                  {view === 'lab' && <PracticeLabView />}
                  {view === 'dashboard' && <DashboardView />}
                </PageReveal>
              </AnimatePresence>
            </Suspense>
          </main>

          <footer className="border-t border-[#E7E7E7] bg-white py-8 dark:border-[#262626] dark:bg-[#111111]">
            <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 text-xs text-[#777777] sm:flex-row sm:px-6 lg:px-8 dark:text-[#A3A3A3]">
              <span>{t.footer.copyright}</span>
              <span>{t.footer.builtFor}</span>
            </div>
          </footer>
        </>
      )}

      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AppProvider>
          <AppShell />
        </AppProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
