import type { StoryOptions } from '../components/PromptInput';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface GenerateStoryRequest {
  prompt: string;
  sceneCount?: number;
  artStyle?: string;
  genre?: string;
  mood?: string;
}

interface SceneData {
  sceneNumber: number;
  text: string;
  imageData: string;
  mimeType: string;
}

interface GenerateStoryResponse {
  success: boolean;
  story?: {
    title: string;
    scenes: SceneData[];
  };
  error?: string;
}

/**
 * Generate a visual novel story
 */
export async function generateStory(
  options: StoryOptions
): Promise<{ title: string; scenes: SceneData[] }> {
  const requestBody: GenerateStoryRequest = {
    prompt: options.prompt,
    sceneCount: options.sceneCount,
    artStyle: options.artStyle,
    genre: options.genre,
    mood: options.mood,
  };

  try {
    const response = await fetch(`${API_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData: GenerateStoryResponse = await response.json();
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const data: GenerateStoryResponse = await response.json();

    if (!data.success || !data.story) {
      throw new Error(data.error || 'Failed to generate story');
    }

    return data.story;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unknown error occurred while generating the story');
  }
}

/**
 * Convert base64 image to Blob URL
 */
export function base64ToBlobUrl(base64Data: string, mimeType: string): string {
  try {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });

    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Error converting base64 to blob:', error);
    return '';
  }
}

/**
 * Cleanup Blob URLs
 */
export function cleanupBlobUrls(urls: string[]): void {
  urls.forEach(url => {
    if (url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  });
}
