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
 * Story generation options
 */
interface StoryOptions {
  artStyle: string;
  genre: string;
  mood: string;
}

/**
 * Generate a complete visual novel story with images
 */
export async function generateStory(
  prompt: string,
  sceneCount: number = 5,
  options: StoryOptions = { artStyle: 'anime', genre: 'fantasy', mood: 'dramatic' }
): Promise<{ title: string; scenes: SceneData[] }> {
  try {
    // Step 1: Generate story structure
    console.log('Generating story structure...');
    const storyStructure = await generateStoryStructure(prompt, sceneCount, options);
    console.log(`Story structure generated: ${storyStructure.title}`);

    // Step 2: Generate images for each scene with character consistency
    console.log('Generating images for each scene...');
    const scenesWithImages: SceneData[] = [];
    let referenceImage: { data: string; mimeType: string } | null = null;

    for (let i = 0; i < storyStructure.scenes.length; i++) {
      const scene = storyStructure.scenes[i];
      console.log(`Generating image for scene ${scene.sceneNumber}/${storyStructure.scenes.length}`);

      let imageData: { data: string; mimeType: string } | null = null;
      let lastError: Error | null = null;

      // Retry logic - try up to 3 times
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          // For the first scene, generate without reference
          // For subsequent scenes, use the first scene as reference for character consistency
          imageData = await generateSceneImage(
            scene.text,
            scene.sceneNumber,
            referenceImage,
            options.artStyle
          );
          break; // Success, exit retry loop
        } catch (error) {
          lastError = error instanceof Error ? error : new Error(String(error));
          console.error(`Attempt ${attempt}/3 failed for scene ${scene.sceneNumber}:`, error);

          if (attempt < 3) {
            // Wait before retrying (exponential backoff)
            const waitTime = attempt * 2000;
            console.log(`Waiting ${waitTime}ms before retry...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
          }
        }
      }

      if (imageData) {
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
      } else {
        console.error(`All attempts failed for scene ${scene.sceneNumber}:`, lastError);
        // Include scene with empty image data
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
 * Get genre-specific writing guidelines
 */
function getGenreGuidelines(genre: string): string {
  const guidelines: Record<string, string> = {
    romance: 'Focus on emotional connections, tender moments, and relationship development. Include romantic tension and heartfelt dialogue.',
    fantasy: 'Include magical elements, fantastical creatures, and imaginative world-building. Create a sense of wonder and adventure.',
    scifi: 'Incorporate futuristic technology, space exploration, or scientific concepts. Create a sense of discovery and innovation.',
    mystery: 'Build suspense and intrigue. Include clues, red herrings, and unexpected revelations. Keep readers guessing.',
    horror: 'Create an atmosphere of dread and tension. Include eerie settings, ominous foreshadowing, and moments of terror.',
    adventure: 'Focus on action, exploration, and heroic challenges. Include exciting set pieces and brave protagonists.',
    sliceoflife: 'Capture everyday moments with warmth and authenticity. Focus on character development and relatable experiences.',
    comedy: 'Include witty dialogue, amusing situations, and lighthearted moments. Keep the tone fun and entertaining.',
  };
  return guidelines[genre] || guidelines.fantasy;
}

/**
 * Get mood-specific atmosphere guidelines
 */
function getMoodGuidelines(mood: string): string {
  const guidelines: Record<string, string> = {
    lighthearted: 'Keep the atmosphere cheerful and uplifting. Use bright, warm descriptions and optimistic undertones.',
    dramatic: 'Create emotional intensity and high stakes. Include powerful moments and significant turning points.',
    mysterious: 'Build an atmosphere of intrigue and secrets. Use shadowy descriptions and hint at hidden truths.',
    dark: 'Create a somber, intense atmosphere. Include challenging themes and emotionally complex situations.',
    romantic: 'Infuse scenes with tenderness and passion. Focus on emotional intimacy and heartfelt connections.',
    action: 'Keep the pace fast and exciting. Include dynamic movement, tension, and thrilling sequences.',
  };
  return guidelines[mood] || guidelines.dramatic;
}

/**
 * Generate story structure with scene text
 */
async function generateStoryStructure(
  prompt: string,
  sceneCount: number,
  options: StoryOptions
): Promise<StoryStructure> {
  const genreGuidelines = getGenreGuidelines(options.genre);
  const moodGuidelines = getMoodGuidelines(options.mood);

  const systemPrompt = `You are a creative visual novel writer specializing in ${options.genre} stories with a ${options.mood} mood.
Generate a complete visual novel story with exactly ${sceneCount} scenes.
Each scene should be vivid and descriptive for image generation.
Focus on creating engaging narratives with clear visual descriptions.

GENRE STYLE: ${genreGuidelines}

MOOD & ATMOSPHERE: ${moodGuidelines}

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
- Progress the narrative
- Reflect the ${options.genre} genre and ${options.mood} atmosphere`;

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
 * Get art style-specific visual guidelines
 */
function getArtStyleGuidelines(artStyle: string): { style: string; description: string } {
  const styles: Record<string, { style: string; description: string }> = {
    anime: {
      style: 'Japanese anime',
      description: 'Classic Japanese anime style with vibrant colors, expressive eyes, clean lines, and dynamic poses. Use cell-shading techniques and bright, saturated color palettes.',
    },
    manga: {
      style: 'Japanese manga',
      description: 'Black and white manga style with dramatic inking, screen tones, and high contrast. Focus on expressive linework, dynamic action lines, and emotional impact through shadows.',
    },
    webtoon: {
      style: 'Korean webtoon/manhwa',
      description: 'Korean webtoon style with soft, pastel colors, smooth gradients, and a more realistic proportion. Use gentle shading and a modern, clean aesthetic.',
    },
    watercolor: {
      style: 'watercolor illustration',
      description: 'Soft, dreamy watercolor style with flowing colors, gentle gradients, and organic textures. Use muted, harmonious color palettes with painterly brushwork.',
    },
    realistic: {
      style: 'semi-realistic',
      description: 'Semi-realistic anime style with detailed features, realistic proportions, and sophisticated lighting. Combine anime aesthetics with realistic rendering techniques.',
    },
    chibi: {
      style: 'chibi/cute',
      description: 'Adorable chibi style with oversized heads, small bodies, and exaggerated cute expressions. Use bright, cheerful colors and simple, rounded shapes.',
    },
  };
  return styles[artStyle] || styles.anime;
}

/**
 * Generate an image for a scene with optional character consistency
 */
async function generateSceneImage(
  sceneText: string,
  sceneNumber: number,
  referenceImage: { data: string; mimeType: string } | null = null,
  artStyle: string = 'anime'
): Promise<{ data: string; mimeType: string }> {
  const artStyleInfo = getArtStyleGuidelines(artStyle);

  let contents: any[];

  if (referenceImage && sceneNumber > 1) {
    // Use reference image for character consistency
    const promptText = `Create a HIGH-QUALITY visual novel illustration in ${artStyleInfo.style} style, using the SAME characters from the reference image:

Scene: "${sceneText}"

ART STYLE: ${artStyleInfo.description}

CRITICAL STYLE REQUIREMENTS:
✓ Use the EXACT SAME character designs, faces, hairstyles, clothing, and proportions from the reference
✓ Maintain the ${artStyleInfo.style} art style consistently with the reference
✓ Professional illustration quality: sharp lines, vibrant colors, detailed shading
✓ Cinematic composition with proper depth and perspective
✓ Clean, polished artwork suitable for commercial visual novels

SCENE REQUIREMENTS:
✓ Change only the background and setting to match the new scene
✓ Adjust character poses and expressions naturally for the scene
✓ Maintain consistent lighting and atmosphere
✓ Format: Widescreen 16:9 landscape
✓ Resolution: 2K, ultra-detailed, crisp and clear

ABSOLUTELY NO TEXT IN IMAGE:
✗ NO speech bubbles or dialogue boxes
✗ NO text, words, letters, or symbols of any language
✗ NO subtitles, captions, or UI elements
✗ NO sound effects text or onomatopoeia
✗ Pure illustration only - let the image speak through visuals alone`;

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
    const promptText = `Create a STUNNING, HIGH-QUALITY visual novel illustration in ${artStyleInfo.style} style:

Scene: "${sceneText}"

ART STYLE: ${artStyleInfo.description}

VISUAL QUALITY REQUIREMENTS:
✓ Professional ${artStyleInfo.style} art style with clean execution
✓ Ultra-detailed, crisp 2K resolution artwork
✓ Colors and techniques appropriate for ${artStyleInfo.style} style
✓ Cinematic composition and dramatic lighting
✓ Polished, commercial-quality illustration
✓ Smooth gradients and professional shading techniques

CHARACTER DESIGN (CRITICAL):
✓ Create distinctive, memorable characters in ${artStyleInfo.style} style
✓ Clear, consistent facial features that can be replicated
✓ Specific hairstyles with identifiable colors and styles
✓ Distinctive clothing and accessories matching the style
✓ Well-proportioned anatomy appropriate for ${artStyleInfo.style}
✓ Expressive faces with emotion

COMPOSITION:
✓ Widescreen 16:9 landscape format
✓ Proper depth of field and perspective
✓ Balanced composition suitable for visual novels
✓ Beautiful, detailed background matching the scene's atmosphere
✓ Professional lighting that enhances the mood

ABSOLUTELY NO TEXT IN IMAGE:
✗ NO speech bubbles or dialogue boxes
✗ NO text, words, letters, or symbols of any language
✗ NO subtitles, captions, or UI elements
✗ NO sound effects text or onomatopoeia
✗ Pure illustration only - let the image speak through visuals alone`;

    contents = [{ text: promptText }];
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
