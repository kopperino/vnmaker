import { useState, useEffect } from 'react';

export function useSceneNavigation(totalScenes: number) {
  const [currentScene, setCurrentScene] = useState(0);

  const next = () => {
    if (currentScene < totalScenes - 1) {
      setCurrentScene(prev => prev + 1);
    }
  };

  const previous = () => {
    if (currentScene > 0) {
      setCurrentScene(prev => prev - 1);
    }
  };

  const goToScene = (index: number) => {
    if (index >= 0 && index < totalScenes) {
      setCurrentScene(index);
    }
  };

  const hasNext = currentScene < totalScenes - 1;
  const hasPrevious = currentScene > 0;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        next();
      } else if (e.key === 'ArrowLeft') {
        previous();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScene, totalScenes]);

  // Reset to first scene when total scenes changes
  useEffect(() => {
    setCurrentScene(0);
  }, [totalScenes]);

  return {
    currentScene,
    next,
    previous,
    goToScene,
    hasNext,
    hasPrevious,
  };
}
