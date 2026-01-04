import type { Scene } from '../types/story';
import { useState, useEffect, memo } from 'react';

interface SceneDisplayProps {
  scene: Scene;
  storyTitle: string;
}

export const SceneDisplay = memo(function SceneDisplay({ scene, storyTitle }: SceneDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    if (scene.imageUrl) {
      const img = new Image();
      img.src = scene.imageUrl;
      img.onload = () => setImageLoaded(true);
    }
  }, [scene.imageUrl]);

  return (
    <div className="relative min-h-screen pb-32 md:pb-36 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Mobile: Stacked layout, Desktop: Side-by-side */}
      <div className="flex flex-col md:flex-row min-h-[calc(100vh-8rem)] md:min-h-[calc(100vh-9rem)]">

        {/* Image Section */}
        <div className="relative w-full md:w-3/5 h-[50vh] md:h-auto md:min-h-full overflow-hidden">
          {scene.imageUrl ? (
            <>
              <div
                className={`absolute inset-0 transition-opacity duration-700 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={scene.imageUrl}
                  alt={`Scene ${scene.sceneNumber}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                    <div className="text-white text-sm md:text-base">Loading artwork...</div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
              <div className="text-white/50 text-sm md:text-base">No image available</div>
            </div>
          )}

          {/* Error indicator */}
          {scene.error && (
            <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-xs md:text-sm font-medium shadow-lg">
              ⚠ Error
            </div>
          )}
        </div>

        {/* Text Panel - Book style */}
        <div className="w-full md:w-2/5 bg-gradient-to-br from-amber-50 to-orange-50 relative flex flex-col min-h-[60vh] md:min-h-full">
          {/* Decorative book binding (desktop only) */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-800 via-amber-600 to-amber-800"></div>
          <div className="hidden md:block absolute left-1 top-0 bottom-0 w-px bg-amber-900/30"></div>

          {/* Text content */}
          <div className="flex-1 flex flex-col justify-center px-6 py-6 md:px-12 md:py-8 lg:px-16 lg:py-12">
            {/* Story title */}
            <div className="mb-3 md:mb-4">
              <h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
                {storyTitle}
              </h1>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mt-2 rounded-full"></div>
            </div>

            {/* Scene number badge */}
            <div className="mb-4 md:mb-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-lg">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
                <span className="font-semibold text-sm md:text-base">Scene {scene.sceneNumber}</span>
              </div>
            </div>

            {/* Scene text - responsive sizing */}
            <div className="flex-1 flex items-center overflow-y-auto max-h-[calc(60vh-8rem)] md:max-h-none">
              <p className="text-gray-800 text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed md:leading-loose lg:leading-loose font-serif whitespace-pre-wrap indent-6 md:indent-8">
                {scene.text}
              </p>
            </div>

            {/* Decorative element */}
            <div className="mt-4 md:mt-6 flex justify-end">
              <div className="w-16 md:w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
