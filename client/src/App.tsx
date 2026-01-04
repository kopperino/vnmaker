import { lazy, Suspense } from 'react';
import { useStoryGenerator } from './hooks/useStoryGenerator';
import { PromptInput, StoryOptions } from './components/PromptInput';
import { PageTransition } from './components/PageTransition';

// Lazy load components that aren't immediately needed
const LoadingScreen = lazy(() => import('./components/LoadingScreen').then(m => ({ default: m.LoadingScreen })));
const ErrorDisplay = lazy(() => import('./components/ErrorDisplay').then(m => ({ default: m.ErrorDisplay })));
const NovelReader = lazy(() => import('./components/NovelReader').then(m => ({ default: m.NovelReader })));

// Loading fallback for Suspense
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="w-8 h-8 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
    </div>
  );
}

function App() {
  const { story, status, error, progress, generateStory, reset } = useStoryGenerator();

  const handleGenerate = (options: StoryOptions) => {
    generateStory(options);
  };

  const handleRetry = () => {
    reset();
  };

  // Render based on status
  if (status === 'error' && error) {
    return (
      <>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <main id="main-content">
          <Suspense fallback={<LoadingFallback />}>
            <PageTransition>
              <ErrorDisplay error={error} onRetry={handleRetry} />
            </PageTransition>
          </Suspense>
        </main>
      </>
    );
  }

  if (status === 'generating-story' || status === 'generating-images') {
    return (
      <>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <main id="main-content">
          <Suspense fallback={<LoadingFallback />}>
            <PageTransition>
              <LoadingScreen status={status} progress={progress} />
            </PageTransition>
          </Suspense>
        </main>
      </>
    );
  }

  if (status === 'completed' && story) {
    return (
      <>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <main id="main-content">
          <Suspense fallback={<LoadingFallback />}>
            <PageTransition>
              <NovelReader story={story} onNewStory={reset} />
            </PageTransition>
          </Suspense>
        </main>
      </>
    );
  }

  // Default: show prompt input (status is 'idle')
  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <main id="main-content">
        <PageTransition>
          <PromptInput onSubmit={handleGenerate} />
        </PageTransition>
      </main>
    </>
  );
}

export default App;
