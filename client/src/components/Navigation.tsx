import { memo } from 'react';
import { FancyButton } from './FancyButton';

interface NavigationProps {
  currentScene: number;
  totalScenes: number;
  onPrevious: () => void;
  onNext: () => void;
  onNewStory: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

export const Navigation = memo(function Navigation({
  currentScene,
  totalScenes,
  onPrevious,
  onNext,
  onNewStory,
  hasPrevious,
  hasNext,
}: NavigationProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 p-3 md:p-4 z-50 shadow-2xl pb-safe-bottom"
      aria-label="Story navigation"
    >
      <span className="sr-only">
        Use left and right arrow keys to navigate between scenes. Currently viewing scene {currentScene + 1} of {totalScenes}.
      </span>
      <div className="max-w-6xl mx-auto">
        {/* Main navigation */}
        <div className="flex items-center justify-between gap-2 md:gap-4 mb-2 md:mb-3">
          {/* Previous button */}
          <FancyButton
            onClick={onPrevious}
            disabled={!hasPrevious}
            variant="primary"
            size="md"
            className="group"
            ariaLabel="Previous scene (left arrow key)"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="hidden sm:inline">Previous</span>
          </FancyButton>

          {/* Scene indicator */}
          <div className="flex-1 text-center">
            <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl px-3 py-2 md:px-6 md:py-3 shadow-lg">
              <div className="text-white font-bold text-sm md:text-lg mb-0 md:mb-1">
                Scene {currentScene + 1} of {totalScenes}
              </div>
              <div className="hidden md:block text-white/70 text-xs">
                Use ← → arrow keys
              </div>
            </div>
            {/* Progress dots */}
            <div className="flex items-center justify-center gap-1 md:gap-1.5 mt-2 md:mt-3">
              {Array.from({ length: totalScenes }, (_, i) => (
                <div
                  key={i}
                  className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
                    i === currentScene
                      ? 'w-6 md:w-8 bg-gradient-to-r from-purple-400 to-pink-400'
                      : 'w-1.5 md:w-2 bg-white/30 hover:bg-white/50'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Next button */}
          <FancyButton
            onClick={onNext}
            disabled={!hasNext}
            variant="primary"
            size="md"
            className="group"
            ariaLabel="Next scene (right arrow key)"
          >
            <span className="hidden sm:inline">Next</span>
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </FancyButton>
        </div>

        {/* New story button */}
        <div className="text-center">
          <button
            onClick={onNewStory}
            className="text-xs md:text-sm text-white/60 hover:text-white transition-colors duration-200 hover:underline min-h-[44px] px-4"
            aria-label="Create a new story"
          >
            ✨ Create New Story
          </button>
        </div>
      </div>
    </nav>
  );
});
