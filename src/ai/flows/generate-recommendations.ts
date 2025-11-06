'use server';

/**
 * @fileOverview Recommends TV shows based on trending streams and user viewing history.
 *
 * - generateRecommendations - A function that generates TV show recommendations.
 * - GenerateRecommendationsInput - The input type for the generateRecommendations function.
 * - GenerateRecommendationsOutput - The return type for the generateRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecommendationsInputSchema = z.object({
  trendingStreams: z
    .array(z.string())
    .describe('List of currently trending TV streams.'),
  viewingHistory: z
    .array(z.string())
    .describe('List of TV streams the user has previously watched.'),
});

export type GenerateRecommendationsInput = z.infer<
  typeof GenerateRecommendationsInputSchema
>;

const GenerateRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('List of recommended TV streams based on trending streams and viewing history.'),
});

export type GenerateRecommendationsOutput = z.infer<
  typeof GenerateRecommendationsOutputSchema
>;

export async function generateRecommendations(
  input: GenerateRecommendationsInput
): Promise<GenerateRecommendationsOutput> {
  return generateRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecommendationsPrompt',
  input: {schema: GenerateRecommendationsInputSchema},
  output: {schema: GenerateRecommendationsOutputSchema},
  prompt: `You are a TV show recommendation expert. Based on the trending streams and the user's viewing history, recommend TV shows the user might enjoy.  The recommendations should be titles of TV streams.

Trending Streams:
{{#each trendingStreams}}- {{this}}\n{{/each}}

Viewing History:
{{#each viewingHistory}}- {{this}}\n{{/each}}

Recommendations:`,
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: GenerateRecommendationsInputSchema,
    outputSchema: GenerateRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
