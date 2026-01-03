import { useStoryGenerator } from './hooks/useStoryGenerator';
import { PromptInput } from './components/PromptInput';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorDisplay } from './components/ErrorDisplay';
import { NovelReader } from './components/NovelReader';
import { PageTransition } from './components/PageTransition';

function App() {
  const { story, status, error, progress, generateStory, reset } = useStoryGenerator();

  const handleGenerate = (prompt: string, sceneCount: number) => {
    generateStory(prompt, sceneCount);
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
          <PageTransition>
            <ErrorDisplay error={error} onRetry={handleRetry} />
          </PageTransition>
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
          <PageTransition>
            <LoadingScreen status={status} progress={progress} />
          </PageTransition>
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
          <PageTransition>
            <NovelReader story={story} onNewStory={reset} />
          </PageTransition>
        </main>
      </>
    );
  }

  // Default: show prompt input
  const isLoading = status === 'generating-story' || status === 'generating-images';
  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <main id="main-content">
        <PageTransition>
          <PromptInput onSubmit={handleGenerate} isLoading={isLoading} />
        </PageTransition>
      </main>
    </>
  );
}

export default App;
