'use client';

import { Recommendation, UserState, ContextAwareness, UserPreferenceProfile } from '@/types';

interface RecommendationRequest {
  mode: 'classic' | 'lazy';
  userState: UserState;
  context?: ContextAwareness;
  userPreferences?: UserPreferenceProfile;
  recentMealNames?: string[];
  language?: string;
  promptConstraint?: string;
}

interface RecommendationResponse {
  recommendation: Recommendation;
  error?: string;
}

interface ImageGenerationResponse {
  imageUrl: string;
  error?: string;
}

/**
 * Get meal recommendation from the API
 */
export const getMealRecommendation = async (
  request: RecommendationRequest
): Promise<Recommendation> => {
  const response = await fetch('/api/recommend', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('Failed to get recommendation');
  }

  const data: RecommendationResponse = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.recommendation;
};

/**
 * Generate meal image from the API
 */
export const generateMealImage = async (
  mealName: string,
  ingredients?: string[],
  cuisine?: string,
  language: string = 'en'
): Promise<string> => {
  try {
    const response = await fetch('/api/generate-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mealName,
        ingredients,
        cuisine,
        language,
      }),
    });

    const data: ImageGenerationResponse = await response.json();
    return data.imageUrl || '';
  } catch (error) {
    console.error('Failed to generate image:', error);
    return '';
  }
};
