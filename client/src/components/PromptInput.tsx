import { useState } from 'react';
import { FancyButton } from './FancyButton';

interface PromptInputProps {
  onSubmit: (prompt: string, sceneCount: number) => void;
  isLoading?: boolean;
}

const EXAMPLE_PROMPTS = [
  "A mysterious detective investigating supernatural cases in a foggy Victorian city",
  "A young chef discovering a magical cookbook that brings recipes to life",
  "An astronaut stranded on an alien planet who must find a way home",
  "A time traveler who accidentally changes history and must fix the timeline",
  "A hacker uncovering a conspiracy in a cyberpunk metropolis",
];

export function PromptInput({ onSubmit, isLoading = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');
  const [sceneCount, setSceneCount] = useState(5);
  const [showExamples, setShowExamples] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim().length >= 10) {
      onSubmit(prompt.trim(), sceneCount);
    }
  };

  const useExample = (example: string) => {
    setPrompt(example);
    setShowExamples(false);
  };

  const isValid = prompt.trim().length >= 10 && prompt.trim().length <= 1000;

  return (
    <div className="min-h-screen h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 top-1/2 left-1/2 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl h-full flex flex-col justify-center py-8 overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="text-center mb-6 lg:mb-8 animate-fade-in flex-shrink-0">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 lg:mb-4 bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
            Visual Novel Generator
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto">
            Create your own AI-powered visual novel with stunning anime-style illustrations
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              2K Quality Images
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Character Consistency
            </span>
          </div>
        </div>

        {/* Main form card */}
        <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/10 animate-fade-in-delay flex-shrink-0">
          <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
            {/* Prompt input */}
            <div>
              <label htmlFor="prompt" className="block text-sm font-semibold text-purple-200 mb-3">
                Describe Your Story
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: A brave knight embarks on a quest to save a kingdom from an ancient dragon..."
                className="w-full h-28 lg:h-36 px-5 py-4 bg-white/5 border-2 border-white/10 focus:border-purple-400 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition-all custom-scrollbar"
                maxLength={1000}
                aria-label="Story description"
                aria-invalid={!isValid && prompt.length > 0}
              />
              <div className="mt-3 flex justify-between text-sm">
                <span className={`font-medium ${isValid ? 'text-green-400' : 'text-gray-500'}`}>
                  {isValid ? '✓ Ready to generate' : 'Minimum 10 characters required'}
                </span>
                <span className="text-gray-400">
                  {prompt.length} / 1000
                </span>
              </div>
            </div>

            {/* Scene count slider */}
            <div>
              <label htmlFor="sceneCount" className="block text-sm font-semibold text-purple-200 mb-3">
                Number of Scenes: <span className="text-pink-300">{sceneCount}</span>
              </label>
              <input
                id="sceneCount"
                type="range"
                min="3"
                max="10"
                value={sceneCount}
                onChange={(e) => setSceneCount(parseInt(e.target.value))}
                className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(236 72 153) ${((sceneCount - 3) / 7) * 100}%, rgba(255,255,255,0.1) ${((sceneCount - 3) / 7) * 100}%, rgba(255,255,255,0.1) 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Shorter (3)</span>
                <span>Longer (10)</span>
              </div>
            </div>

            {/* Example prompts */}
            <div>
              <button
                type="button"
                onClick={() => setShowExamples(!showExamples)}
                className="flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200 transition-colors font-medium"
              >
                <svg className={`w-4 h-4 transition-transform ${showExamples ? 'rotate-90' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                {showExamples ? 'Hide' : 'Show'} example prompts
              </button>

              {showExamples && (
                <div className="mt-4 space-y-2 animate-slide-down">
                  {EXAMPLE_PROMPTS.map((example, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => useExample(example)}
                      className="w-full text-left p-4 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-gray-300 hover:text-white transition-all border border-white/5 hover:border-purple-400/50 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                      aria-label={`Use example prompt: ${example}`}
                    >
                      <span className="opacity-50 group-hover:opacity-100">💡</span> {example}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Submit button */}
            <FancyButton
              type="submit"
              disabled={!isValid || isLoading}
              loading={isLoading}
              fullWidth
              size="xl"
              ariaLabel={isLoading ? "Generating visual novel" : isValid ? "Generate visual novel" : "Enter story prompt to enable generation"}
            >
              {isLoading ? '⚡ Generating...' : isValid ? '✨ Generate My Visual Novel' : '📝 Enter Your Story Idea'}
            </FancyButton>
          </form>

          <p className="mt-6 text-xs text-center text-gray-400">
            <span className="inline-flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Generation takes 2-5 minutes
            </span>
            {' • '}
            <span>Powered by Google Gemini 3 Pro</span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.3s both;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
