'use server';

/**
 * @fileOverview A personalized frame suggestion AI agent.
 *
 * - suggestFrames - A function that suggests frames based on user preferences.
 * - SuggestFramesInput - The input type for the suggestFrames function.
 * - SuggestFramesOutput - The return type for the suggestFrames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFramesInputSchema = z.object({
  faceShape: z
    .string()
    .describe('The shape of the user\'s face (e.g., round, oval, square).'),
  stylePreference: z
    .string()
    .describe('The user\'s style preference (e.g., modern, classic, bold).'),
  colorPreference: z
    .string()
    .describe('The user\'s color preference for frames (e.g., black, silver, brown).')
    .optional(),
  materialPreference: z
    .string()
    .describe('The user\'s material preference for frames (e.g., metal, plastic, wood).')
    .optional(),
  brandPreference: z
    .string()
    .describe('The user\'s brand preference for frames (e.g., Ray-Ban, Gucci, Oakley).')
    .optional(),
  occasion: z
    .string()
    .describe('The occasion the frames will be used for (e.g., everyday, sports, formal).')
    .optional(),
});
export type SuggestFramesInput = z.infer<typeof SuggestFramesInputSchema>;

const SuggestFramesOutputSchema = z.object({
  suggestedFrames: z
    .array(z.string())
    .describe('A list of suggested frame names that match the user\'s preferences.'),
  reasoning: z
    .string()
    .describe('Explanation of why these frames were suggested based on preferences.'),
});
export type SuggestFramesOutput = z.infer<typeof SuggestFramesOutputSchema>;

export async function suggestFrames(input: SuggestFramesInput): Promise<SuggestFramesOutput> {
  return suggestFramesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFramesPrompt',
  input: {schema: SuggestFramesInputSchema},
  output: {schema: SuggestFramesOutputSchema},
  prompt: `You are an expert eyewear stylist. A user has provided their preferences for frames. Suggest frames that match these preferences.

Face Shape: {{{faceShape}}}
Style Preference: {{{stylePreference}}}
{{#if colorPreference}}Color Preference: {{{colorPreference}}}{{/if}}
{{#if materialPreference}}Material Preference: {{{materialPreference}}}{{/if}}
{{#if brandPreference}}Brand Preference: {{{brandPreference}}}{{/if}}
{{#if occasion}}Occasion: {{{occasion}}}{{/if}}

Based on these preferences, suggest frames, explaining why each frame is a good match. List only the frame names in the suggestedFrames array.
Provide a short explanation of your reasoning in the reasoning field.
`,  
});

const suggestFramesFlow = ai.defineFlow(
  {
    name: 'suggestFramesFlow',
    inputSchema: SuggestFramesInputSchema,
    outputSchema: SuggestFramesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
