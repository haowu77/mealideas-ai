import { Recommendation, Mood, DietaryPrefs } from './index';

// Feedback types for user reactions
export type InitialFeedback = 'want_to_try' | 'okay' | 'not_interested';
export type FollowUpFeedback = 'made_loved' | 'made_okay' | 'didnt_make';

export interface RecordFeedback {
  initialRating?: InitialFeedback;
  initialRatedAt?: string;
  followUp?: FollowUpFeedback;
  followUpAt?: string;
}

export interface HistoryRecord {
  id: string;
  timestamp: string;
  recommendation: Recommendation;
  userContext: {
    mood: Mood;
    prefs: DietaryPrefs;
    ingredients: string;
  };
  isFavorite: boolean;
  feedback?: RecordFeedback;
}

export interface HistoryStorage {
  version: number;
  records: HistoryRecord[];
}

export const HISTORY_STORAGE_KEY = 'mealai_history';
export const HISTORY_VERSION = 1;
