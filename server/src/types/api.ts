export interface GenerateStoryRequest {
  prompt: string;
  sceneCount?: number;  // Optional: default to 5-7 scenes
}

export interface SceneData {
  sceneNumber: number;
  text: string;
  imageData: string;    // Base64 encoded
  mimeType: string;
}

export interface GenerateStoryResponse {
  success: boolean;
  story?: {
    title: string;
    scenes: SceneData[];
  };
  error?: string;
}

export interface StoryStructure {
  title: string;
  scenes: Array<{
    sceneNumber: number;
    text: string;
  }>;
}
