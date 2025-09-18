'use server';

/**
 * @fileOverview A virtual try-on AI agent.
 *
 * - tryOnFrames - A function that generates an image of a person wearing frames.
 * - TryOnFramesInput - The input type for the tryOnFrames function.
 * - TryOnFramesOutput - The return type for the tryOnFrames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TryOnFramesInputSchema = z.object({
  productImage: z
    .string()
    .describe(
      "The image of the product to try on, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
   userImage: z.string().optional().describe(
      "A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. If not provided, a stock photo will be used."
    ),
});
export type TryOnFramesInput = z.infer<typeof TryOnFramesInputSchema>;

const TryOnFramesOutputSchema = z.object({
    generatedImage: z.string().describe("The generated image of the person wearing the frames as a data URI.")
});
export type TryOnFramesOutput = z.infer<typeof TryOnFramesOutputSchema>;

export async function tryOnFrames(input: TryOnFramesInput): Promise<TryOnFramesOutput> {
  return tryOnFramesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tryOnFramesPrompt',
  input: {schema: TryOnFramesInputSchema},
  output: {schema: z.object({
      generatedImage: z.string().describe("The generated image URL.")
  })},
  prompt: `You are an expert at generating realistic images. A user wants to virtually try on a pair of glasses. 
  
  Product Image: {{media url=productImage}}
  
  {{#if userImage}}
  User Image: {{media url=userImage}}
  Generate a new image by placing the glasses from the Product Image onto the user's face in the User Image. The fit should be natural and realistic.
  {{else}}
  Generate a realistic image of a person wearing the glasses from the Product Image. The person should be looking at the camera.
  {{/if}}
  
  Return the generated image as a data URI.`,
   config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
  model: 'googleai/gemini-2.5-flash-image-preview',
});

const tryOnFramesFlow = ai.defineFlow(
  {
    name: 'tryOnFramesFlow',
    inputSchema: TryOnFramesInputSchema,
    outputSchema: TryOnFramesOutputSchema,
  },
  async input => {
    const response = await prompt(input);
    const imagePart = response.media;

    if (!imagePart || !imagePart.url) {
        throw new Error('Image generation failed.');
    }
    
    return { generatedImage: imagePart.url };
  }
);
