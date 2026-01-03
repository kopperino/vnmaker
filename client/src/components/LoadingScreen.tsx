import type { GenerationStatus } from '../types/story';

interface LoadingScreenProps {
  status: GenerationStatus;
  progress: number;
}

export function LoadingScreen({ status, progress }: LoadingScreenProps) {
  const isComplete = progress >= 100;

  const getStatusText = () => {
    switch (status) {
      case 'generating-story':
        return 'Crafting Your Story';
      case 'generating-images':
        return 'Painting Your Scenes';
      default:
        return 'Creating Magic';
    }
  };

  const getSubText = () => {
    switch (status) {
      case 'generating-story':
        return 'Our AI is weaving a captivating narrative just for you...';
      case 'generating-images':
        return 'Bringing your story to life with beautiful illustrations...';
      default:
        return 'Please wait while we create something amazing...';
    }
  };

  const getTip = () => {
    const tips = [
      'Visual novels originated in Japan in the 1980s',
      'The first scene establishes character designs for consistency',
      'Each image is generated at 2K resolution for quality',
      'Your story is unique and generated just for you',
      'AI analyzes your prompt to create cohesive scenes',
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {isComplete ? (
          /* Success Screen */
          <>
            {/* Success checkmark icon */}
            <div className="relative inline-block mb-8 animate-success-bounce">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-glow-purple-lg">
                <svg
                  className="w-16 h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            {/* Success message */}
            <h2 className="text-5xl font-bold text-white mb-4 animate-fade-in">
              Story Complete!
            </h2>
            <p className="text-gray-300 text-xl mb-8 animate-fade-in-delay">
              Your visual novel is ready to explore
            </p>

            {/* Loading message */}
            <div className="flex items-center justify-center gap-3 text-purple-300">
              <div className="w-4 h-4 border-2 border-purple-300/30 border-t-purple-300 rounded-full animate-spin"></div>
              <span className="text-sm">Loading your story...</span>
            </div>
          </>
        ) : (
          /* Loading Screen */
          <>
            {/* Animated logo/icon */}
            <div className="relative inline-block mb-8">
              {/* Outer ring */}
              <div className="absolute inset-0 w-32 h-32">
                <div className="w-full h-full border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
              </div>
              {/* Middle ring */}
              <div className="absolute inset-2 w-28 h-28">
                <div className="w-full h-full border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin-slow"></div>
              </div>
              {/* Inner glow */}
              <div className="w-32 h-32 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Status text */}
            <h2 className="text-4xl font-bold text-white mb-3 animate-fade-in">
              {getStatusText()}
            </h2>
            <p className="text-gray-300 text-lg mb-12 animate-fade-in-delay">
              {getSubText()}
            </p>

            {/* Progress bar */}
            <div className="w-full max-w-md mx-auto mb-4">
              <div className="h-3 bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm border border-gray-700/50">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 transition-all duration-1000 ease-out relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-purple-300 font-semibold">{progress}%</span>
              </div>
            </div>

            {/* Fun tip */}
            <div className="mt-12 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <p className="text-sm text-gray-300 mb-1">Did you know?</p>
              <p className="text-white">{getTip()}</p>
            </div>

            {/* Estimated time */}
            <div className="mt-8 text-sm text-gray-400">
              <p>This may take 2-5 minutes • Please keep this tab open</p>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delay {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in-delay 0.6s ease-out 0.2s both;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}
