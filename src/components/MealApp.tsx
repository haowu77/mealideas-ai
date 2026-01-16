'use client';

import { useState, useEffect, useCallback, useRef, ChangeEvent } from 'react';
import {
  Mood,
  UserState,
  DietaryPrefs,
  RecommendationState,
  AppMode,
  ContextAwareness,
} from '@/types';
import { InitialFeedback } from '@/types/history';
import { getMealRecommendation, generateMealImage } from '@/lib/api';
import { getContextAwareness, analyzeUserPreferences } from '@/lib/context';
import { useHistory } from '@/hooks/useHistory';
import { useDebouncedCallback } from '@/hooks/useDebounce';
import { HistoryPanel } from '@/components/History';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InputPanel } from '@/components/InputPanel';
import { ResultPanel } from '@/components/ResultPanel';

// LocalStorage key for app mode preference
const APP_MODE_KEY = 'mealai_app_mode';

export const MealApp = () => {
  // App mode: lazy (auto-recommend on load) or classic (manual trigger)
  const [appMode, setAppMode] = useState<AppMode>('lazy');

  // Context awareness for lazy mode
  const [contextAwareness, setContextAwareness] = useState<ContextAwareness | null>(null);

  // User input state
  const [userState, setUserState] = useState<UserState>({
    mood: null,
    ingredients: '',
    image: null,
    location: null,
    prefs: {
      vegetarian: false,
      spicy: false,
      healthy: false,
      budget: false,
      lowSugar: false,
      glutenFree: false,
    },
  });

  // Recommendation state
  const [recState, setRecState] = useState<RecommendationState>({
    hasInitialResult: false,
    isLoading: true,
    isUpdating: false,
    isImageLoading: false,
    result: null,
    error: null,
  });

  const [isRecognizing, setIsRecognizing] = useState(false);
  const [historyPanelOpen, setHistoryPanelOpen] = useState(false);
  const [currentRecordId, setCurrentRecordId] = useState<string | null>(null);

  const { records, addRecord, toggleFavorite, deleteRecord, clearAll, updateFeedback } = useHistory();

  // Use ref to access latest records without triggering function recreation
  const recordsRef = useRef(records);
  useEffect(() => {
    recordsRef.current = records;
  }, [records]);

  // Track if we just completed initial load
  const justCompletedInitialLoad = useRef(false);

  // Track if lazy mode has been initialized
  const lazyModeInitializedRef = useRef(false);

  // Load app mode from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(APP_MODE_KEY);
    if (saved === 'classic' || saved === 'lazy') {
      setAppMode(saved);
      if (saved === 'classic') {
        setRecState(prev => ({ ...prev, isLoading: false }));
        setUserState(prev => ({ ...prev, mood: Mood.RANDOM }));
      }
    }
  }, []);

  // Save app mode preference
  useEffect(() => {
    localStorage.setItem(APP_MODE_KEY, appMode);
  }, [appMode]);

  // Toggle app mode
  const toggleAppMode = () => {
    const newMode = appMode === 'lazy' ? 'classic' : 'lazy';
    setAppMode(newMode);
    if (newMode === 'classic') {
      setUserState((prev) => ({ ...prev, mood: Mood.RANDOM }));
      setRecState({
        hasInitialResult: false,
        isLoading: false,
        isUpdating: false,
        isImageLoading: false,
        result: null,
        error: null,
      });
      lazyModeInitializedRef.current = false;
    } else {
      setUserState((prev) => ({ ...prev, mood: null }));
      lazyModeInitializedRef.current = false;
    }
  };

  // Lazy mode fetch recommendation
  const fetchLazyRecommendation = useCallback(
    async (isInitial: boolean = false) => {
      if (isInitial) {
        setRecState((prev) => ({ ...prev, isLoading: true, error: null }));
      } else {
        setRecState((prev) => ({ ...prev, isUpdating: true, error: null }));
      }

      try {
        // Get context awareness
        const context = getContextAwareness();
        setContextAwareness(context);

        // Analyze user preferences from history
        const userPrefs = analyzeUserPreferences(recordsRef.current);

        // Extract recent meal names to avoid duplicates
        const recentMealNames = recordsRef.current
          .slice(0, 10)
          .map((r) => r.recommendation.mealName)
          .filter((name): name is string => !!name);

        // Get lazy mode recommendation
        const result = await getMealRecommendation({
          mode: 'lazy',
          userState,
          context,
          userPreferences: userPrefs,
          recentMealNames,
          language: 'en',
        });

        // Save to history
        const moodForHistory = userState.mood || (context.inferredMood as unknown as Mood);
        const record = addRecord(result, {
          mood: moodForHistory,
          prefs: userState.prefs,
          ingredients: userState.ingredients,
        });
        setCurrentRecordId(record.id);

        // Mark that initial load just completed
        if (isInitial) {
          justCompletedInitialLoad.current = true;
        }

        // Update UI immediately (without image) for progressive loading
        setRecState({
          hasInitialResult: true,
          isLoading: false,
          isUpdating: false,
          isImageLoading: true,
          result,
          error: null,
        });

        // Generate image in background
        generateMealImage(
          result.mealName,
          result.ingredients || [],
          result.cuisine || '',
          'en'
        ).then((imageUrl) => {
          if (imageUrl) {
            setRecState((prev) => ({
              ...prev,
              isImageLoading: false,
              result: prev.result ? { ...prev.result, image: imageUrl } : prev.result,
            }));
          } else {
            setRecState((prev) => ({ ...prev, isImageLoading: false }));
          }
        }).catch((e) => {
          console.error('Failed to generate image:', e);
          setRecState((prev) => ({ ...prev, isImageLoading: false }));
        });
      } catch (err) {
        console.error('Lazy mode error:', err);
        setRecState((prev) => ({
          ...prev,
          isLoading: false,
          isUpdating: false,
          isImageLoading: false,
          error: 'Even the lazy chef needs a moment. Refresh?',
        }));
      }
    },
    [userState, addRecord]
  );

  // Classic mode fetch recommendation
  const fetchRecommendation = useCallback(
    async (isInitial: boolean = false) => {
      if (isInitial) {
        setRecState((prev) => ({ ...prev, isLoading: true, error: null }));
      } else {
        setRecState((prev) => ({ ...prev, isUpdating: true, error: null }));
      }

      try {
        const result = await getMealRecommendation({
          mode: 'classic',
          userState,
          language: 'en',
        });

        // Save to history
        if (userState.mood) {
          const record = addRecord(result, {
            mood: userState.mood,
            prefs: userState.prefs,
            ingredients: userState.ingredients,
          });
          setCurrentRecordId(record.id);
        }

        // Update UI immediately
        setRecState({
          hasInitialResult: true,
          isLoading: false,
          isUpdating: false,
          isImageLoading: true,
          result,
          error: null,
        });

        // Generate image in background
        generateMealImage(
          result.mealName,
          result.ingredients || [],
          result.cuisine || '',
          'en'
        ).then((imageUrl) => {
          if (imageUrl) {
            setRecState((prev) => ({
              ...prev,
              isImageLoading: false,
              result: prev.result ? { ...prev.result, image: imageUrl } : prev.result,
            }));
          } else {
            setRecState((prev) => ({ ...prev, isImageLoading: false }));
          }
        }).catch((e) => {
          console.error('Failed to generate image:', e);
          setRecState((prev) => ({ ...prev, isImageLoading: false }));
        });
      } catch (err) {
        const errorMessage = 'Even the chef is confused. Try again?';
        setRecState((prev) => ({
          ...prev,
          isLoading: false,
          isUpdating: false,
          isImageLoading: false,
          error: errorMessage,
        }));
      }
    },
    [userState, addRecord]
  );

  // Initialize lazy mode on mount
  useEffect(() => {
    if (appMode === 'lazy' && !lazyModeInitializedRef.current) {
      lazyModeInitializedRef.current = true;
      fetchLazyRecommendation(true);
    }
  }, [appMode, fetchLazyRecommendation]);

  // Debounced fetch for auto-updates
  const debouncedFetch = useDebouncedCallback(() => {
    if (appMode === 'lazy') {
      fetchLazyRecommendation(false);
    } else {
      fetchRecommendation(false);
    }
  }, 1500);

  // Auto-update when inputs change
  useEffect(() => {
    if (justCompletedInitialLoad.current) {
      justCompletedInitialLoad.current = false;
      return;
    }

    if (recState.hasInitialResult) {
      debouncedFetch();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userState.mood, userState.ingredients, JSON.stringify(userState.prefs), appMode, recState.hasInitialResult]);

  // Toggle dietary preference
  const togglePref = (id: keyof DietaryPrefs) => {
    setUserState(prev => ({
      ...prev,
      prefs: { ...prev.prefs, [id]: !prev.prefs[id] }
    }));
  };

  // Handle image upload
  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageData = reader.result as string;
        setUserState(prev => ({ ...prev, image: imageData }));
        setIsRecognizing(true);
        // TODO: Implement ingredient recognition
        setIsRecognizing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Initial decide button click
  const handleDecide = () => {
    fetchRecommendation(true);
  };

  // Reset to initial state
  const handleReset = () => {
    if (appMode === 'lazy') {
      lazyModeInitializedRef.current = false;
      setRecState({
        hasInitialResult: false,
        isLoading: true,
        isUpdating: false,
        isImageLoading: false,
        result: null,
        error: null,
      });
      setCurrentRecordId(null);
    } else {
      setRecState({
        hasInitialResult: false,
        isLoading: false,
        isUpdating: false,
        isImageLoading: false,
        result: null,
        error: null,
      });
      setCurrentRecordId(null);
    }
  };

  // Get current record's favorite status
  const currentRecord = currentRecordId ? records.find(r => r.id === currentRecordId) : null;

  // Handle feedback rating
  const handleFeedback = useCallback((rating: InitialFeedback) => {
    if (currentRecordId) {
      updateFeedback(currentRecordId, {
        initialRating: rating,
        initialRatedAt: new Date().toISOString(),
      });
    }
  }, [currentRecordId, updateFeedback]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 selection:bg-orange-200">
      <Header
        onLogoClick={handleReset}
        onHistoryClick={() => setHistoryPanelOpen(true)}
        onChallengeClick={() => {}}
        appMode={appMode}
        onModeToggle={toggleAppMode}
      />

      <main className="container mx-auto pt-24 pb-32 px-4">
        <div className="flex flex-col md:flex-row md:gap-8 lg:gap-12 max-w-6xl mx-auto">
          <ResultPanel
            hasInitialResult={recState.hasInitialResult}
            isLoading={recState.isLoading}
            isUpdating={recState.isUpdating}
            isImageLoading={recState.isImageLoading}
            result={recState.result}
            onShare={() => {}}
            onToggleFavorite={currentRecordId ? () => toggleFavorite(currentRecordId) : undefined}
            isFavorite={currentRecord?.isFavorite}
            onFeedback={handleFeedback}
            currentFeedback={currentRecord?.feedback?.initialRating}
          />

          <InputPanel
            selectedMood={userState.mood}
            onMoodSelect={(mood) => setUserState((prev) => ({ ...prev, mood }))}
            dietaryPrefs={userState.prefs}
            onTogglePref={togglePref}
            ingredients={userState.ingredients}
            onIngredientsChange={(value) => setUserState((prev) => ({ ...prev, ingredients: value }))}
            image={userState.image}
            onImageUpload={handleImageUpload}
            onImageRemove={() => setUserState((prev) => ({ ...prev, image: null }))}
            isRecognizing={isRecognizing}
            onDecide={handleDecide}
            isLoading={recState.isLoading}
            hasInitialResult={recState.hasInitialResult}
            error={recState.error}
            appMode={appMode}
            contextAwareness={contextAwareness}
          />
        </div>
      </main>

      <Footer />

      <HistoryPanel
        isOpen={historyPanelOpen}
        onClose={() => setHistoryPanelOpen(false)}
        records={records}
        onToggleFavorite={toggleFavorite}
        onDelete={deleteRecord}
        onClearAll={clearAll}
      />
    </div>
  );
};
