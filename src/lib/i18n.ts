'use client';

// Temporary i18n solution - will be replaced with next-intl
// This provides basic translation functionality for the migration

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '简体中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]['code'];

// Import translations from locales
const translations: Record<string, Record<string, Record<string, unknown>>> = {
  en: {
    common: {
      whatShouldYouEat: "What should you eat?",
      justSnapOrType: "Just snap a pic or type what's in your fridge",
      iSenseFeeling: "I sense you're feeling...",
      contemplative: "Contemplative",
      adjustBelow: "Adjust below if needed, or trust my vibe",
      wantDifferentVibe: "Want a different vibe?",
      howAreYouFeeling: "How are you feeling?",
      whatsInFridge: "What's in your fridge?",
      ingredientsPlaceholder: "e.g., chicken, tomatoes, cheese...",
      recognizing: "Scanning...",
      replacePhoto: "Replace Photo",
      fridgeScan: "Fridge Scan",
      thinking: "Thinking...",
      decideForMe: "Decide for Me",
      autoUpdating: "Auto-updating as you change inputs",
      poweredBy: "Powered by AI",
      cancel: "Cancel",
      lazy: "Lazy",
      classic: "Classic",
      emptyState: {
        title: "Get Your Perfect Meal Idea",
        description: "Pick your mood, and we'll decide the rest. No options, no scrolling — just one perfect answer.",
        hint: "Start from the panel",
        tagline: "No more decisions",
      },
      feedback: {
        wantToTry: "Want to try!",
        okay: "Okay",
        notInterested: "Not for me",
        thanks: "Thanks for your feedback!",
        howDoYouFeel: "How do you feel about this recommendation?",
      },
      days: {
        sunday: "Sunday",
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
      },
      timeOfDay: {
        morning: "morning",
        noon: "noon",
        afternoon: "afternoon",
        evening: "evening",
        night: "late night",
      },
      seasons: {
        spring: "Spring",
        summer: "Summer",
        autumn: "Autumn",
        winter: "Winter",
      },
    },
    moods: {
      random: { label: "Random" },
      exhausted: { label: "Exhausted" },
      indecisive: { label: "Indecisive" },
      comfort: { label: "Comfort Seeker" },
      fast: { label: "Fast & Focused" },
      emotionalTags: {
        healing: { label: "Healing" },
        energy_boost: { label: "Energy Boost" },
        midnight_comfort: { label: "Midnight Comfort" },
        flavor_adventure: { label: "Flavor Adventure" },
        nostalgia: { label: "Nostalgia" },
        mini_celebration: { label: "Mini Celebration" },
        mind_body: { label: "Mind & Body" },
        lazy_day: { label: "Lazy Day" },
      },
    },
    dietary: {
      title: "Dietary Preferences",
      vegetarian: { label: "Vegetarian" },
      spicy: { label: "Spicy Lover" },
      healthy: { label: "Healthy/Clean" },
      budget: { label: "Budget Friendly" },
      lowSugar: { label: "Low Sugar" },
      glutenFree: { label: "Gluten Free" },
    },
    results: {
      loading: {
        calculating: "Finding the perfect meal...",
        updating: "Updating...",
        subtitle: "Analyzing your mood and preferences",
      },
      resultCard: {
        stopThinking: "Stop Thinking",
        yourMealIdea: "Your Meal Idea",
        homeChef: "Home Chef",
        mins: "mins",
        cal: "cal",
        servings: "{{count}} servings",
        ingredients: "Ingredients",
        steps: "Steps",
        yourJourney: "Your Cooking Journey",
        startCooking: "Start Cooking",
        shareButton: "Share",
        decisionEliminated: "Decision Eliminated",
        generatingImage: "AI generating image...",
        whyIChoseThis: "Why I Chose This",
        whyThisBeatsAlternatives: "Why This Beats Alternatives",
      },
    },
    history: {
      title: "History",
      all: "All",
      favorites: "Favorites",
      empty: "No meal history yet",
      emptyDescription: "Your meal recommendations will appear here",
      favoritesEmpty: "No favorites yet",
      favoritesEmptyDescription: "Tap the heart to save your favorite meals",
      clearHistory: "Clear History",
      clearConfirm: "Are you sure?",
      clearAll: "Clear All",
      today: "Today",
      yesterday: "Yesterday",
      daysAgo: "{{count}} days ago",
      takeout: "Takeout",
      cook: "Cook",
    },
    gdpr: {
      footer: {
        privacyPolicy: "Privacy Policy",
        termsOfService: "Terms of Service",
        manageData: "Manage Data",
        cookieSettings: "Cookie Settings",
        contact: "Contact",
      },
    },
  },
};

// Get nested value from object
const getNestedValue = (obj: unknown, path: string, defaultValue?: string): string => {
  const keys = path.split('.');
  let current = obj as Record<string, unknown>;

  for (const key of keys) {
    if (current === undefined || current === null) {
      return defaultValue || path;
    }
    current = current[key] as Record<string, unknown>;
  }

  return (current as unknown as string) ?? defaultValue ?? path;
};

// Simulated i18n instance for language change
class I18nInstance {
  language: SupportedLanguage = 'en';

  changeLanguage(lang: SupportedLanguage) {
    this.language = lang;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('mealai_language', lang);
    }
  }
}

const i18nInstance = new I18nInstance();

export const useTranslation = (namespace?: string | string[]) => {
  const lang = i18nInstance.language;

  const t = (key: string, optionsOrDefault?: string | { defaultValue?: string; count?: number }): string => {
    // Handle both string and object second argument
    const options = typeof optionsOrDefault === 'string'
      ? { defaultValue: optionsOrDefault }
      : optionsOrDefault;

    // Handle namespace:key format
    let ns = 'common';
    let keyPath = key;

    if (key.includes(':')) {
      const [namespace, rest] = key.split(':');
      ns = namespace;
      keyPath = rest;
    } else if (typeof namespace === 'string') {
      ns = namespace;
    } else if (Array.isArray(namespace) && namespace.length > 0) {
      ns = namespace[0];
    }

    const langData = translations[lang] || translations.en;
    const nsData = langData[ns] || {};

    let result = getNestedValue(nsData, keyPath, options?.defaultValue);

    // Handle interpolation
    if (options?.count !== undefined) {
      result = result.replace('{{count}}', String(options.count));
    }

    return result;
  };

  return { t, i18n: i18nInstance };
};

// Re-export for compatibility
export default { useTranslation };
