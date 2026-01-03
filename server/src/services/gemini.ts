import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import type { StoryStructure, SceneData } from "../types/api.js";

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from root directory
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

// Initialize Gemini client with API key
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error('GEMINI_API_KEY environment variable is not set');
}

const ai = new GoogleGenAI({ apiKey });

/**
 * Generate a complete visual novel story with images
 */
export async function generateStory(
  prompt: string,
  sceneCount: number = 5
): Promise<{ title: string; scenes: SceneData[] }> {
  try {
    // Step 1: Generate story structure
    console.log('Generating story structure...');
    const storyStructure = await generateStoryStructure(prompt, sceneCount);
    console.log(`Story structure generated: ${storyStructure.title}`);

    // Step 2: Generate images for each scene with character consistency
    console.log('Generating images for each scene...');
    const scenesWithImages: SceneData[] = [];
    let referenceImage: { data: string; mimeType: string } | null = null;

    for (let i = 0; i < storyStructure.scenes.length; i++) {
      const scene = storyStructure.scenes[i];
      console.log(`Generating image for scene ${scene.sceneNumber}/${storyStructure.scenes.length}`);

      try {
        // For the first scene, generate without reference
        // For subsequent scenes, use the first scene as reference for character consistency
        const imageData = await generateSceneImage(
          scene.text,
          scene.sceneNumber,
          referenceImage
        );

        const sceneData = {
          sceneNumber: scene.sceneNumber,
          text: scene.text,
          imageData: imageData.data,
          mimeType: imageData.mimeType,
        };

        scenesWithImages.push(sceneData);

        // Save the first scene's image as reference for subsequent scenes
        if (i === 0) {
          referenceImage = imageData;
          console.log('First scene generated - will use as reference for character consistency');
        }
      } catch (error) {
        console.error(`Error generating image for scene ${scene.sceneNumber}:`, error);
        // Include scene with error message
        scenesWithImages.push({
          sceneNumber: scene.sceneNumber,
          text: scene.text,
          imageData: '',
          mimeType: 'image/png',
        });
      }
    }

    return {
      title: storyStructure.title,
      scenes: scenesWithImages,
    };
  } catch (error) {
    console.error('Error in generateStory:', error);
    throw error;
  }
}

/**
 * Generate story structure with scene text
 */
async function generateStoryStructure(
  prompt: string,
  sceneCount: number
): Promise<StoryStructure> {
  const systemPrompt = `You are a creative visual novel writer.
Generate a complete visual novel story with exactly ${sceneCount} scenes.
Each scene should be vivid and descriptive for image generation.
Focus on creating engaging narratives with clear visual descriptions.

IMPORTANT: Return ONLY valid JSON with no additional text or formatting.
Format:
{
  "title": "Engaging Story Title",
  "scenes": [
    { "sceneNumber": 1, "text": "Detailed scene description with visual details and dialogue..." },
    { "sceneNumber": 2, "text": "Next scene description..." }
  ]
}

Each scene should:
- Be 2-4 sentences long
- Include visual details (setting, characters, mood)
- Be descriptive enough for image generation
- Progress the narrative`;

  const userPrompt = `Story idea: ${prompt}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents: `${systemPrompt}\n\n${userPrompt}`,
    generationConfig: {
      temperature: 0.8,
      topP: 0.95,
      topK: 40,
    },
  } as any);

  // Extract text from response
  if (!response.candidates || !response.candidates[0] || !response.candidates[0].content) {
    throw new Error('No response from AI model');
  }

  let responseText = '';
  const parts = response.candidates[0].content.parts;
  if (parts) {
    for (const part of parts) {
      if (part.text) {
        responseText += part.text;
      }
    }
  }

  // Clean up response text - remove markdown code blocks if present
  responseText = responseText.trim();
  responseText = responseText.replace(/```json\s*/g, '');
  responseText = responseText.replace(/```\s*/g, '');
  responseText = responseText.trim();

  // Parse JSON response
  try {
    const storyStructure: StoryStructure = JSON.parse(responseText);

    // Validate structure
    if (!storyStructure.title || !Array.isArray(storyStructure.scenes)) {
      throw new Error('Invalid story structure format');
    }

    return storyStructure;
  } catch (parseError) {
    console.error('Failed to parse story structure:', responseText);
    throw new Error(`Failed to parse AI response as JSON: ${parseError}`);
  }
}

/**
 * Generate an image for a scene with optional character consistency
 */
async function generateSceneImage(
  sceneText: string,
  sceneNumber: number,
  referenceImage: { data: string; mimeType: string } | null = null
): Promise<{ data: string; mimeType: string }> {

  let contents: any[];

  if (referenceImage && sceneNumber > 1) {
    // Use reference image for character consistency
    const promptText = `Create a HIGH-QUALITY visual novel illustration using the SAME characters from the reference image:

Scene: "${sceneText}"

CRITICAL STYLE REQUIREMENTS:
✓ Use the EXACT SAME character designs, faces, hairstyles, clothing, and proportions from the reference
✓ Match the anime/manga art style, line weight, and color palette exactly
✓ Professional illustration quality: sharp lines, vibrant colors, detailed shading
✓ Cinematic composition with proper depth and perspective
✓ Clean, polished artwork suitable for commercial visual novels

SCENE REQUIREMENTS:
✓ Change only the background and setting to match the new scene
✓ Adjust character poses and expressions naturally for the scene
✓ Maintain consistent lighting and atmosphere
✓ Format: Widescreen 16:9 landscape
✓ Resolution: 2K, ultra-detailed, crisp and clear`;

    contents = [
      {
        inlineData: {
          mimeType: referenceImage.mimeType,
          data: referenceImage.data,
        },
      },
      { text: promptText },
    ];
  } else {
    // First scene - generate without reference
    const promptText = `Create a STUNNING, HIGH-QUALITY visual novel illustration:

Scene: "${sceneText}"

VISUAL QUALITY REQUIREMENTS:
✓ Professional anime/manga art style with clean, sharp lines
✓ Ultra-detailed, crisp 2K resolution artwork
✓ Vibrant, rich colors with professional color grading
✓ Cinematic composition and dramatic lighting
✓ Polished, commercial-quality illustration
✓ Smooth gradients and professional shading techniques

CHARACTER DESIGN (CRITICAL):
✓ Create distinctive, memorable characters with UNIQUE features
✓ Clear, consistent facial features that can be replicated
✓ Specific hairstyles with identifiable colors and styles
✓ Distinctive clothing and accessories
✓ Well-proportioned anatomy and appealing character designs
✓ Expressive faces with emotion

COMPOSITION:
✓ Widescreen 16:9 landscape format
✓ Proper depth of field and perspective
✓ Balanced composition suitable for visual novels
✓ Beautiful, detailed background matching the scene's atmosphere
✓ Professional lighting that enhances the mood`;

    contents = promptText;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents,
    responseModalities: ['IMAGE'],
    generationConfig: {
      temperature: 0.7,
    },
    imageConfig: {
      aspectRatio: '16:9',
      imageSize: '2K',
    },
  } as any);

  // Extract image from response
  if (!response.candidates || !response.candidates[0] || !response.candidates[0].content) {
    throw new Error('No image response from AI model');
  }

  const parts = response.candidates[0].content.parts;
  if (parts) {
    for (const part of parts) {
      if (part.inlineData) {
        const imageData = part.inlineData.data;
        const mimeType = part.inlineData.mimeType || 'image/png';
        if (imageData) {
          return {
            data: imageData,
            mimeType,
          };
        }
      }
    }
  }

  throw new Error('No image data in response');
}
