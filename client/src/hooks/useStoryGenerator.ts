import { useState, useEffect } from 'react';
import type { Story, Scene, GenerationStatus } from '../types/story';
import type { StoryOptions } from '../components/PromptInput';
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

  const generateStory = async (options: StoryOptions) => {
    try {
      setStatus('generating-story');
      setError(null);
      setProgress(0);

      // Simulate progress during entire generation (0-95%)
      // The API handles both story and images, so we simulate the full process
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          // Slow down progress as it approaches 95% to avoid hitting 100% before completion
          const increment = prev < 30 ? 2 : prev < 60 ? 1.5 : prev < 80 ? 1 : 0.5;
          return Math.min(prev + increment, 95);
        });
      }, 2000); // Update every 2 seconds

      // Update status to generating images after initial progress
      const statusUpdateTimeout = setTimeout(() => {
        setStatus('generating-images');
      }, 15000); // Switch to "generating images" after 15 seconds

      // Call API to generate story (this handles both story and image generation)
      const response = await apiGenerateStory(options);

      clearInterval(progressInterval);
      clearTimeout(statusUpdateTimeout);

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

      const newStory: Story = {
        id: `story-${Date.now()}`,
        title: response.title,
        prompt: options.prompt,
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
