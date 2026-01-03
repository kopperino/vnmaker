export interface Scene {
  id: string;
  sceneNumber: number;
  text: string;
  imageData?: string;     // Base64 encoded image
  imageUrl?: string;      // Blob URL for display
  mimeType?: string;
  error?: string;         // Scene-specific error
}

export interface Story {
  id: string;
  title: string;
  prompt: string;
  scenes: Scene[];
  createdAt: Date;
}

export type GenerationStatus =
  | 'idle'
  | 'generating-story'
  | 'generating-images'
  | 'completed'
  | 'error';
