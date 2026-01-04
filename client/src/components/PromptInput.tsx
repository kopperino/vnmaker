import { useState } from 'react';
import { FancyButton } from './FancyButton';
import { ParticleBackground } from './ParticleBackground';

// Art style options with icons
const ART_STYLES = [
  { id: 'anime', label: 'Anime', icon: '🎨' },
  { id: 'manga', label: 'Manga', icon: '📖' },
  { id: 'webtoon', label: 'Webtoon', icon: '📱' },
  { id: 'watercolor', label: 'Watercolor', icon: '🖌️' },
  { id: 'realistic', label: 'Realistic', icon: '🎭' },
  { id: 'chibi', label: 'Chibi', icon: '🌸' },
];

// Genre options
const GENRES = [
  { id: 'romance', label: 'Romance', emoji: '💕' },
  { id: 'fantasy', label: 'Fantasy', emoji: '🧙' },
  { id: 'scifi', label: 'Sci-Fi', emoji: '🚀' },
  { id: 'mystery', label: 'Mystery', emoji: '🔍' },
  { id: 'horror', label: 'Horror', emoji: '👻' },
  { id: 'adventure', label: 'Adventure', emoji: '⚔️' },
  { id: 'sliceoflife', label: 'Slice of Life', emoji: '☕' },
  { id: 'comedy', label: 'Comedy', emoji: '😄' },
];

// Mood options
const MOODS = [
  { id: 'lighthearted', label: 'Light', emoji: '☀️' },
  { id: 'dramatic', label: 'Dramatic', emoji: '🎭' },
  { id: 'mysterious', label: 'Mysterious', emoji: '🌙' },
  { id: 'dark', label: 'Dark', emoji: '🖤' },
  { id: 'romantic', label: 'Romantic', emoji: '💗' },
  { id: 'action', label: 'Action', emoji: '⚡' },
];

export interface StoryOptions {
  prompt: string;
  sceneCount: number;
  artStyle: string;
  genre: string;
  mood: string;
}

interface PromptInputProps {
  onSubmit: (options: StoryOptions) => void;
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
  const [artStyle, setArtStyle] = useState('anime');
  const [genre, setGenre] = useState('fantasy');
  const [mood, setMood] = useState('dramatic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim().length >= 10) {
      onSubmit({
        prompt: prompt.trim(),
        sceneCount,
        artStyle,
        genre,
        mood,
      });
    }
  };

  const useExample = (example: string) => {
    setPrompt(example);
  };

  const isValid = prompt.trim().length >= 10 && prompt.trim().length <= 1000;

  return (
    <div className="h-full flex items-start justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-y-auto custom-scrollbar">
      {/* Particle background */}
      <ParticleBackground />

      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 top-1/2 left-1/2 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl py-6">
        {/* Header with branding */}
        <div className="text-center mb-6 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">vn</span>
            <span className="text-white">maker</span>
          </h1>
          <p className="text-gray-400 text-sm mb-4">
            Create stunning visual novels with AI in minutes
          </p>

          {/* Feature highlights */}
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            <span className="px-3 py-1 bg-white/10 rounded-full text-gray-300">
              2K HD Images
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-gray-300">
              Character Consistency
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-gray-300">
              6 Art Styles
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-gray-300">
              No Design Skills Needed
            </span>
          </div>
        </div>

        {/* Main form card */}
        <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 animate-fade-in-delay">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Prompt input */}
            <div>
              <label htmlFor="prompt" className="block text-sm font-semibold text-purple-200 mb-3">
                Describe Your Story
              </label>
              <span id="prompt-description" className="sr-only">
                Enter a story prompt between 10 and 1000 characters. Describe the setting, characters, or plot you want for your visual novel.
              </span>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: A brave knight embarks on a quest to save a kingdom from an ancient dragon..."
                className="w-full h-24 px-5 py-4 bg-white/5 border-2 border-white/10 focus:border-purple-400 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition-all custom-scrollbar"
                maxLength={1000}
                aria-label="Story description"
                aria-describedby="prompt-description"
                aria-invalid={!isValid && prompt.length > 0}
              />
              <div className="mt-2 flex justify-between text-sm">
                <span className={`font-medium ${isValid ? 'text-green-400' : 'text-gray-500'}`}>
                  {isValid ? '✓ Ready to generate' : 'Minimum 10 characters required'}
                </span>
                <span className="text-gray-400">
                  {prompt.length} / 1000
                </span>
              </div>
            </div>

            {/* Style Options - Two rows */}
            <div className="space-y-4">
              {/* Art Style - Full width, horizontal */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <label className="block text-xs font-semibold text-purple-300 mb-3 uppercase tracking-wide">
                  Art Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {ART_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setArtStyle(style.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                        artStyle === style.id
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                      aria-pressed={artStyle === style.id}
                    >
                      <span>{style.icon}</span>
                      <span>{style.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Genre and Mood side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Genre */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <label className="block text-xs font-semibold text-purple-300 mb-3 uppercase tracking-wide">
                    Genre
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {GENRES.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGenre(g.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                          genre === g.id
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                        aria-pressed={genre === g.id}
                      >
                        <span>{g.emoji}</span>
                        <span>{g.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <label className="block text-xs font-semibold text-purple-300 mb-3 uppercase tracking-wide">
                    Mood
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MOODS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMood(m.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                          mood === m.id
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                        aria-pressed={mood === m.id}
                      >
                        <span>{m.emoji}</span>
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Scene count and examples in a row */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Scene count slider */}
              <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/10">
                <label htmlFor="sceneCount" className="block text-xs font-semibold text-purple-300 mb-2 uppercase tracking-wide">
                  Scenes: <span className="text-pink-400">{sceneCount}</span>
                </label>
                <input
                  id="sceneCount"
                  type="range"
                  min="3"
                  max="10"
                  value={sceneCount}
                  onChange={(e) => setSceneCount(parseInt(e.target.value))}
                  aria-label={`Number of scenes: ${sceneCount}`}
                  aria-valuenow={sceneCount}
                  aria-valuemin={3}
                  aria-valuemax={10}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(236 72 153) ${((sceneCount - 3) / 7) * 100}%, rgba(255,255,255,0.1) ${((sceneCount - 3) / 7) * 100}%, rgba(255,255,255,0.1) 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>3</span>
                  <span>10</span>
                </div>
              </div>

              {/* Quick examples */}
              <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/10">
                <label className="block text-xs font-semibold text-purple-300 mb-2 uppercase tracking-wide">
                  Need inspiration?
                </label>
                <button
                  type="button"
                  onClick={() => useExample(EXAMPLE_PROMPTS[Math.floor(Math.random() * EXAMPLE_PROMPTS.length)])}
                  className="w-full px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition-all border border-white/10 hover:border-purple-400/30"
                >
                  <span className="mr-1">💡</span> Random example
                </button>
              </div>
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

          <p className="mt-4 text-xs text-center text-gray-500">
            Generation takes 2-5 minutes • Free to use • Powered by AI
          </p>
        </div>
      </div>
    </div>
  );
}
