'use server';

import {generateRecommendations, GenerateRecommendationsInput} from '@/ai/flows/generate-recommendations';

export async function getAiRecommendations(input: GenerateRecommendationsInput) {
  try {
    const output = await generateRecommendations(input);
    return {recommendations: output.recommendations};
  } catch (error) {
    console.error('Error getting AI recommendations:', error);
    return {error: 'Failed to generate recommendations. Please try again later.'};
  }
}
