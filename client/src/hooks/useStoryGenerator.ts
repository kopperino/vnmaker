import { useState, useEffect } from 'react';
import type { Story, Scene, GenerationStatus } from '../types/story';
import { generateStory as apiGenerateStory, base64ToBlobUrl, cleanupBlobUrls } from '../utils/api';

export function useStoryGenerator() {
  const [story, setStory] = useState<Story | null>(null);
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Cleanup blob URLs when component unmounts
  useEffect(() => {
    return () => {
      if (story) {
        const blobUrls = story.scenes
          .map(scene => scene.imageUrl)
          .filter((url): url is string => !!url);
        cleanupBlobUrls(blobUrls);
      }
    };
  }, [story]);

  const generateStory = async (prompt: string, sceneCount: number = 5) => {
    try {
      setStatus('generating-story');
      setError(null);
      setProgress(0);

      // Simulate progress during story generation (0-40%)
      const storyProgressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev < 35) return prev + 1;
          return prev;
        });
      }, 800);

      // Call API to generate story
      const response = await apiGenerateStory(prompt, sceneCount);
      clearInterval(storyProgressInterval);

      setStatus('generating-images');
      setProgress(40);

      // Simulate progress during image generation (40-95%)
      const imageProgressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev < 90) return prev + 2;
          return prev;
        });
      }, 1000);

      // Convert base64 images to Blob URLs
      const scenes: Scene[] = response.scenes.map((sceneData) => {
        const imageUrl = sceneData.imageData
          ? base64ToBlobUrl(sceneData.imageData, sceneData.mimeType)
          : undefined;

        return {
          id: `scene-${sceneData.sceneNumber}`,
          sceneNumber: sceneData.sceneNumber,
          text: sceneData.text,
          imageData: sceneData.imageData,
          imageUrl,
          mimeType: sceneData.mimeType,
        };
      });

      clearInterval(imageProgressInterval);

      const newStory: Story = {
        id: `story-${Date.now()}`,
        title: response.title,
        prompt,
        scenes,
        createdAt: new Date(),
      };

      setProgress(100);
      setStory(newStory);
      setStatus('completed');
    } catch (err) {
      console.error('Error generating story:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setStatus('error');
    }
  };

  const reset = () => {
    // Cleanup blob URLs
    if (story) {
      const blobUrls = story.scenes
        .map(scene => scene.imageUrl)
        .filter((url): url is string => !!url);
      cleanupBlobUrls(blobUrls);
    }

    setStory(null);
    setStatus('idle');
    setError(null);
    setProgress(0);
  };

  return {
    story,
    status,
    error,
    progress,
    generateStory,
    reset,
  };
}
