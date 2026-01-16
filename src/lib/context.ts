import { ContextAwareness, UserPreferenceProfile } from '@/types';
import { HistoryRecord } from '@/types/history';
import { TIME_MOOD_MAP, DAY_MOOD_MAP } from './constants';

/**
 * Get time of day based on current hour
 */
export const getTimeOfDay = (): ContextAwareness['timeOfDay'] => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 14) return 'noon';
  if (hour >= 14 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
};

/**
 * Get current season based on month
 */
export const getSeason = (): ContextAwareness['season'] => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
};

/**
 * Get meal type based on time of day
 */
const getMealType = (timeOfDay: ContextAwareness['timeOfDay']): string => {
  const mealTypeMap: Record<ContextAwareness['timeOfDay'], string> = {
    morning: 'Breakfast',
    noon: 'Lunch',
    afternoon: 'Snack',
    evening: 'Dinner',
    night: 'Snack',
  };
  return mealTypeMap[timeOfDay];
};

/**
 * Infer emotional mood based on time and day of week
 */
const inferMood = (timeOfDay: ContextAwareness['timeOfDay'], dayOfWeek: string): string => {
  const timeMoods = TIME_MOOD_MAP[timeOfDay] || ['healing'];
  const dayMoods = DAY_MOOD_MAP[dayOfWeek] || [];

  // Find intersection of time-based and day-based moods
  const combinedMoods = timeMoods.filter((m) => dayMoods.includes(m));

  // If intersection exists, pick randomly from it; otherwise pick from time-based moods
  const moodPool = combinedMoods.length > 0 ? combinedMoods : timeMoods;
  return moodPool[Math.floor(Math.random() * moodPool.length)];
};

/**
 * Get full context awareness for lazy mode
 */
export const getContextAwareness = (): ContextAwareness => {
  const timeOfDay = getTimeOfDay();
  const season = getSeason();
  const dayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const mealType = getMealType(timeOfDay);
  const inferredMood = inferMood(timeOfDay, dayOfWeek);

  return {
    timeOfDay,
    mealType,
    dayOfWeek,
    season,
    inferredMood,
  };
};

/**
 * Analyze user preferences from history records
 */
export const analyzeUserPreferences = (records: HistoryRecord[]): UserPreferenceProfile => {
  if (records.length === 0) {
    return {
      favoriteCuisines: [],
      preferredDifficulty: [],
      recentEmotionalTags: [],
    };
  }

  // Analyze favorited recipes
  const favorites = records.filter((r) => r.isFavorite);
  const cuisineCounts: Record<string, number> = {};
  const difficultyCounts: Record<string, number> = {};
  const emotionalTagCounts: Record<string, number> = {};

  favorites.forEach((r) => {
    if (r.recommendation.cuisine) {
      cuisineCounts[r.recommendation.cuisine] = (cuisineCounts[r.recommendation.cuisine] || 0) + 1;
    }
    if (r.recommendation.difficulty) {
      difficultyCounts[r.recommendation.difficulty] =
        (difficultyCounts[r.recommendation.difficulty] || 0) + 1;
    }
    r.recommendation.emotionalTags?.forEach((tag) => {
      emotionalTagCounts[tag] = (emotionalTagCounts[tag] || 0) + 1;
    });
  });

  // Also look at recent emotional tags from all records
  const recentRecords = records.slice(0, 10);
  recentRecords.forEach((r) => {
    r.recommendation.emotionalTags?.forEach((tag) => {
      emotionalTagCounts[tag] = (emotionalTagCounts[tag] || 0) + 0.5;
    });
  });

  return {
    favoriteCuisines: Object.entries(cuisineCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k]) => k),
    preferredDifficulty: Object.entries(difficultyCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([k]) => k),
    recentEmotionalTags: Object.entries(emotionalTagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k]) => k),
  };
};
