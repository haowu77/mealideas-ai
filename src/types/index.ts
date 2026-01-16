
export enum AppStep {
  MAIN = 'MAIN',
  THINKING = 'THINKING',
  RESULT = 'RESULT'
}

export enum Mood {
  RANDOM = 'Random',
  TIRED = 'Exhausted',
  INDECISIVE = 'Indecisive',
  COMFORT = 'Comfort Seekers',
  FAST = 'Fast & Focused'
}

export interface Recommendation {
  mealName: string;
  reason: string;
  executionTip: string;
  ingredients?: string[];
  steps?: string[];
  prepTime?: number;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  // DummyJSON fields
  image?: string;
  cuisine?: string;
  servings?: number;
  calories?: number;
  source?: 'dummyjson' | 'ai';
  // Takeout indicator
  isTakeout?: boolean;
  // Emotional enhancement fields (lazy mode)
  emotionalTags?: string[];
  emotionalDescription?: string;
  emotionalSteps?: string[];
  contextReason?: string;
  // Agent personality voice (lazy mode)
  agentVoice?: {
    emotionalAcknowledgement: string;  // "I can see you're exhausted..."
    decisionProcess: string;            // "I looked at your fridge, considered..."
    comparisonReasoning: string[];      // ["Speed: Ready in 20 mins vs 45+", ...]
    confidenceStatement: string;        // "This is the best choice for you right now"
  };
}

// AI response format for hybrid recommendation
export interface AIRecommendationIntent {
  searchQuery: string;
  mealType: string;
  tags: string[];
  reason: string;
  executionTip: string;
  // Fallback recipe (used when DummyJSON has no match)
  mealName: string;
  ingredients: string[];
  steps: string[];
  prepTime: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  // Emotional enhancement fields (lazy mode)
  emotionalTags?: string[];
  emotionalDescription?: string;
  emotionalSteps?: string[];
  contextReason?: string;
  // Agent personality voice (lazy mode)
  agentVoice?: {
    emotionalAcknowledgement: string;  // "I can see you're exhausted..."
    decisionProcess: string;            // "I looked at your fridge, considered..."
    comparisonReasoning: string[];      // ["Speed: Ready in 20 mins vs 45+", ...]
    confidenceStatement: string;        // "This is the best choice for you right now"
  };
}

export interface DietaryPrefs {
  vegetarian: boolean;
  spicy: boolean;
  healthy: boolean;
  budget: boolean;
  lowSugar: boolean;
  glutenFree: boolean;
}

export interface UserState {
  mood: Mood | null;
  ingredients: string;
  image: string | null;
  location: { latitude: number; longitude: number } | null;
  prefs: DietaryPrefs;
}

// Single-page recommendation state
export interface RecommendationState {
  hasInitialResult: boolean;
  isLoading: boolean;
  isUpdating: boolean;
  isImageLoading: boolean;
  result: Recommendation | null;
  error: string | null;
}

// App mode for lazy vs classic experience
export type AppMode = 'lazy' | 'classic';

// Emotional tag definition
export interface EmotionalTag {
  id: string;
  label: string;
  emoji: string;
  description: string;
  keywords: string[]; // Maps to DummyJSON tags for search
}

// Context awareness for lazy mode
export interface ContextAwareness {
  timeOfDay: 'morning' | 'noon' | 'afternoon' | 'evening' | 'night';
  mealType: string;
  dayOfWeek: string;
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  inferredMood: string; // Emotional tag id
}

// User preference profile learned from history
export interface UserPreferenceProfile {
  favoriteCuisines: string[];
  preferredDifficulty: string[];
  recentEmotionalTags: string[];
}
