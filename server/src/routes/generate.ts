import { Router, Request, Response } from 'express';
import type { GenerateStoryRequest, GenerateStoryResponse } from '../types/api.js';
import { generateStory } from '../services/gemini.js';

const router = Router();

/**
 * POST /api/generate
 * Generate a visual novel story with images
 */
router.post('/generate', async (req: Request, res: Response) => {
  try {
    const { prompt, sceneCount = 5, artStyle = 'anime', genre = 'fantasy', mood = 'dramatic' }: GenerateStoryRequest = req.body;

    // Validation
    if (!prompt || typeof prompt !== 'string') {
      const response: GenerateStoryResponse = {
        success: false,
        error: 'Prompt is required and must be a string',
      };
      return res.status(400).json(response);
    }

    if (prompt.length < 10) {
      const response: GenerateStoryResponse = {
        success: false,
        error: 'Prompt must be at least 10 characters long',
      };
      return res.status(400).json(response);
    }

    if (prompt.length > 1000) {
      const response: GenerateStoryResponse = {
        success: false,
        error: 'Prompt must be less than 1000 characters',
      };
      return res.status(400).json(response);
    }

    if (sceneCount < 3 || sceneCount > 10) {
      const response: GenerateStoryResponse = {
        success: false,
        error: 'Scene count must be between 3 and 10',
      };
      return res.status(400).json(response);
    }

    console.log(`Generating story for prompt: "${prompt.substring(0, 50)}..."`);
    console.log(`Options: artStyle=${artStyle}, genre=${genre}, mood=${mood}, sceneCount=${sceneCount}`);

    // Generate story
    const story = await generateStory(prompt, sceneCount, { artStyle, genre, mood });

    const response: GenerateStoryResponse = {
      success: true,
      story,
    };

    res.json(response);
  } catch (error) {
    console.error('Error in generate route:', error);

    const response: GenerateStoryResponse = {
      success: false,
      error: error instanceof Error ? error.message : 'An unknown error occurred',
    };

    res.status(500).json(response);
  }
});

export default router;
