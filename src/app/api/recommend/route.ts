import { NextRequest, NextResponse } from 'next/server';
import {
  Recommendation,
  UserState,
  ContextAwareness,
  UserPreferenceProfile,
} from '@/types';
import { EMOTIONAL_TAGS, getSystemInstruction, getLazyModeSystemInstruction, CUISINE_PREFERENCES_BY_LANGUAGE } from '@/lib/constants';

// Model constants
const TEXT_MODEL = 'gpt-4o-mini';

// Clean markdown code blocks from AI response
const cleanJsonResponse = (text: string): string => {
  let cleaned = text.trim();

  // Remove markdown code blocks
  const jsonMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    cleaned = jsonMatch[1].trim();
  }

  // Try to find JSON object if there's extra text around it
  const jsonObjectMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonObjectMatch) {
    cleaned = jsonObjectMatch[0];
  }

  // Fix common JSON issues from AI
  cleaned = cleaned.replace(/,(\s*[}\]])/g, '$1');
  cleaned = cleaned.replace(/[\x00-\x1F\x7F]/g, ' ');

  return cleaned;
};

// AI response format
interface AIRecipeResponse {
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  mealType: string;
  image: string;
  reason: string;
  executionTip: string;
  emotionalTags?: string[];
  emotionalDescription?: string;
  emotionalSteps?: string[];
  contextReason?: string;
  agentVoice?: {
    emotionalAcknowledgement: string;
    decisionProcess: string;
    comparisonReasoning: string[];
    confidenceStatement: string;
  };
}

// Convert AI response to Recommendation format
const convertToRecommendation = (recipe: AIRecipeResponse): Recommendation => {
  return {
    mealName: recipe.name,
    reason: recipe.reason,
    executionTip: recipe.executionTip || recipe.instructions[0] || "Start prepping your ingredients!",
    ingredients: recipe.ingredients,
    steps: recipe.instructions,
    prepTime: recipe.prepTimeMinutes + recipe.cookTimeMinutes,
    difficulty: recipe.difficulty,
    image: recipe.image,
    cuisine: recipe.cuisine,
    servings: recipe.servings,
    calories: recipe.caloriesPerServing,
    source: 'ai',
    emotionalTags: recipe.emotionalTags,
    emotionalDescription: recipe.emotionalDescription,
    emotionalSteps: recipe.emotionalSteps,
    contextReason: recipe.contextReason,
    agentVoice: recipe.agentVoice,
  };
};

// Get meal type based on time of day
const getMealTypeFromTime = (): string => {
  const timeOfDay = new Date().getHours();
  if (timeOfDay >= 5 && timeOfDay < 11) return "Breakfast";
  if (timeOfDay >= 11 && timeOfDay < 16) return "Lunch";
  if (timeOfDay >= 16 && timeOfDay < 23) return "Dinner";
  return "Snack";
};

// Build user prompt for lazy mode
const buildLazyModePrompt = (
  context: ContextAwareness,
  userPreferences: UserPreferenceProfile,
  userState: UserState,
  recentMealNames: string[] = [],
  language: string = 'en'
): string => {
  const prefString = Object.entries(userState.prefs)
    .filter(([_, val]) => val)
    .map(([key]) => key)
    .join(', ');

  const inferredTag = EMOTIONAL_TAGS.find((t) => t.id === context.inferredMood);

  const recentMealsSection = recentMealNames.length > 0
    ? `\n\n⚠️ AVOID THESE RECENT MEALS (user already had them recently):\n${recentMealNames.map(name => `- ${name}`).join('\n')}\nYou MUST recommend something DIFFERENT from the above list.`
    : '';

  const outputLang = CUISINE_PREFERENCES_BY_LANGUAGE[language]?.outputLanguage || 'English';

  return `OUTPUT LANGUAGE: ${outputLang}

CONTEXT AWARENESS:
Time of Day: ${context.timeOfDay} (${context.mealType})
Day: ${context.dayOfWeek}
Season: ${context.season}
AI Inferred Mood: ${inferredTag?.label || 'Healing'} - ${inferredTag?.description || 'Warm your soul'}

USER PREFERENCES (learned from history):
${userPreferences.favoriteCuisines.length > 0 ? `Favorite Cuisines: ${userPreferences.favoriteCuisines.join(', ')}` : 'No cuisine preference yet'}
${userPreferences.preferredDifficulty.length > 0 ? `Preferred Difficulty: ${userPreferences.preferredDifficulty.join(', ')}` : ''}
${userPreferences.recentEmotionalTags.length > 0 ? `Recent Emotional Tags: ${userPreferences.recentEmotionalTags.join(', ')}` : ''}

USER ADJUSTMENTS (if any):
${userState.mood ? `Mood Override: ${userState.mood}` : 'No mood override'}
${prefString ? `Dietary Preferences: ${prefString}` : 'No dietary restrictions'}
${userState.ingredients ? `⚠️ AVAILABLE INGREDIENTS (MUST USE THESE): ${userState.ingredients}` : 'No specific ingredients'}${recentMealsSection}
${userState.ingredients ? `
⚠️ CRITICAL - INGREDIENT PRIORITY RULES:
1. You MUST use AT LEAST 70% of the AVAILABLE INGREDIENTS listed above.
2. The main protein/vegetable MUST come from the user's available ingredients.
3. You may ONLY add: basic pantry staples (salt, pepper, olive oil, garlic, onion, common spices).
4. NEVER suggest ingredients the user doesn't have as main components.
5. If user's ingredients are limited, suggest a SIMPLE dish that uses what they have.
6. The recipe should feel like "I made this with what I had" not "I need to go shopping".` : ''}

Based on this context, recommend the PERFECT meal for RIGHT NOW.`;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      mode = 'lazy', // 'classic' or 'lazy'
      userState,
      context,
      userPreferences,
      recentMealNames = [],
      language = 'en',
      promptConstraint,
    } = body as {
      mode: 'classic' | 'lazy';
      userState: UserState;
      context?: ContextAwareness;
      userPreferences?: UserPreferenceProfile;
      recentMealNames?: string[];
      language?: string;
      promptConstraint?: string;
    };

    const apiKey = process.env.DEERAPI_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    let systemPrompt: string;
    let userPrompt: string;

    if (mode === 'lazy' && context && userPreferences) {
      // Lazy mode
      systemPrompt = getLazyModeSystemInstruction(language);
      userPrompt = buildLazyModePrompt(context, userPreferences, userState, recentMealNames, language);
      if (promptConstraint) {
        userPrompt = `${promptConstraint}\n\n${userPrompt}`;
      }
    } else {
      // Classic mode
      const mealType = getMealTypeFromTime();
      const prefString = Object.entries(userState.prefs)
        .filter(([_, val]) => val)
        .map(([key]) => key)
        .join(', ');
      const outputLang = CUISINE_PREFERENCES_BY_LANGUAGE[language]?.outputLanguage || 'English';

      systemPrompt = getSystemInstruction(language);
      userPrompt = `OUTPUT LANGUAGE: ${outputLang}
${promptConstraint ? `\n${promptConstraint}\n` : ''}
CONTEXT:
Time: ${mealType}
Mood: ${userState.mood}
Dietary Preferences: ${prefString || 'None specified'}
${userState.ingredients ? `\nAVAILABLE INGREDIENTS: ${userState.ingredients}` : ''}

Recommend a complete meal with full recipe in ${outputLang}.`;
    }

    const content: Array<{ type: string; text?: string; image_url?: { url: string } }> = [
      { type: 'text', text: userPrompt }
    ];

    if (userState.image) {
      content.push({
        type: 'image_url',
        image_url: { url: userState.image }
      });
    }

    const response = await fetch('https://api.deerapi.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: TEXT_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content }
        ]
      })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('AI API error:', error);
      return NextResponse.json(
        { error: 'Failed to get recommendation' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const rawText = data.choices?.[0]?.message?.content || '{}';
    const text = cleanJsonResponse(rawText);

    let recipe: AIRecipeResponse;
    try {
      recipe = JSON.parse(text);
    } catch (e) {
      console.error('Failed to parse AI response:', e);
      return NextResponse.json(
        { error: 'Invalid response from AI' },
        { status: 500 }
      );
    }

    const recommendation = convertToRecommendation(recipe);

    return NextResponse.json({ recommendation });
  } catch (error) {
    console.error('Recommendation API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
