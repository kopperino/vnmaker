import { useState } from 'react';
import type { GenerationStatus } from '../types/story';

const TIPS = [
  'Visual novels originated in Japan in the 1980s',
  'The first scene establishes character designs for consistency',
  'Each image is generated at 2K resolution for quality',
  'Your story is unique and generated just for you',
  'AI analyzes your prompt to create cohesive scenes',
];

interface LoadingScreenProps {
  status: GenerationStatus;
  progress: number;
}

export function LoadingScreen({ status }: LoadingScreenProps) {
  // Pick a random tip once and keep it stable
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center max-w-md">
        {/* Animated logo/icon */}
        <div className="relative inline-block mb-8">
          {/* Outer ring */}
          <div className="absolute inset-0 w-28 h-28">
            <div className="w-full h-full border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
          </div>
          {/* Middle ring */}
          <div className="absolute inset-2 w-24 h-24">
            <div className="w-full h-full border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin-slow"></div>
          </div>
          {/* Inner glow */}
          <div className="w-28 h-28 flex items-center justify-center">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Status text */}
        <h2 className="text-3xl font-bold text-white mb-2">
          {getStatusText()}
        </h2>
        <p className="text-gray-400 text-base mb-8">
          {getSubText()}
        </p>

        {/* Fun tip */}
        <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <p className="text-xs text-gray-400 mb-1">Did you know?</p>
          <p className="text-gray-200 text-sm">{tip}</p>
        </div>

        {/* Estimated time */}
        <p className="mt-6 text-xs text-gray-500">
          This may take 2-5 minutes • Please keep this tab open
        </p>
      </div>
    </div>
  );
}
