'use client';

import { ChangeEvent } from 'react';
import { Mood, DietaryPrefs, AppMode, ContextAwareness } from '@/types';
import { EMOTIONAL_TAGS } from '@/lib/constants';
import { useTranslation } from '@/lib/i18n';
import { MoodSelector } from './MoodSelector';
import { DietaryPrefsSelector } from './DietaryPrefsSelector';
import { IngredientsInput } from './IngredientsInput';
import { DecideButton } from './DecideButton';

interface InputPanelProps {
  selectedMood: Mood | null;
  onMoodSelect: (mood: Mood) => void;
  dietaryPrefs: DietaryPrefs;
  onTogglePref: (id: keyof DietaryPrefs) => void;
  ingredients: string;
  onIngredientsChange: (value: string) => void;
  image: string | null;
  onImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onImageRemove: () => void;
  isRecognizing: boolean;
  onDecide: () => void;
  isLoading: boolean;
  hasInitialResult: boolean;
  error: string | null;
  appMode: AppMode;
  contextAwareness: ContextAwareness | null;
}

export const InputPanel = ({
  selectedMood,
  onMoodSelect,
  dietaryPrefs,
  onTogglePref,
  ingredients,
  onIngredientsChange,
  image,
  onImageUpload,
  onImageRemove,
  isRecognizing,
  onDecide,
  isLoading,
  hasInitialResult,
  error,
  appMode,
  contextAwareness,
}: InputPanelProps) => {
  const { t } = useTranslation(['common', 'moods', 'dietary']);

  const inferredTag = contextAwareness
    ? EMOTIONAL_TAGS.find((tag) => tag.id === contextAwareness.inferredMood)
    : null;

  return (
    <div className="w-full md:w-1/2 lg:w-5/12 flex-shrink-0">
      <div className="md:sticky md:top-28">
        <div className="space-y-6">
          {/* Title - different for lazy vs classic mode */}
          {appMode === 'lazy' ? (
            <div className="text-center md:text-left mb-8">
              {contextAwareness && (
                <div className="bg-gradient-to-r from-purple-50 to-orange-50 rounded-2xl p-5 mb-4 border border-purple-100">
                  <p className="text-base text-gray-600 font-medium">
                    {t('common:iSenseFeeling')}
                  </p>
                  <p className="text-2xl font-black text-purple-600 mt-1">
                    {inferredTag?.emoji} {inferredTag ? t(`moods:emotionalTags.${inferredTag.id}.label`, { defaultValue: inferredTag.label }) : t('common:contemplative')}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {t(`common:days.${contextAwareness.dayOfWeek.toLowerCase()}`)} {t(`common:timeOfDay.${contextAwareness.timeOfDay}`)} &middot;{' '}
                    {t(`common:seasons.${contextAwareness.season}`)}
                  </p>
                </div>
              )}
              <p className="text-gray-400 font-medium text-sm">
                {t('common:adjustBelow')}
              </p>
            </div>
          ) : (
            !hasInitialResult && (
              <div className="text-center md:text-left mb-8">
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                  {t('common:whatShouldYouEat')}
                </h1>
                <p className="text-gray-400 font-medium mt-2">{t('common:justSnapOrType')}</p>
              </div>
            )
          )}

          {/* Section Label */}
          <div>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
              {appMode === 'lazy' ? t('common:wantDifferentVibe') : t('common:howAreYouFeeling')}
            </h3>
            <MoodSelector selected={selectedMood} onSelect={onMoodSelect} />
          </div>

          {/* Dietary Preferences */}
          <div>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
              {t('dietary:title')}
            </h3>
            <DietaryPrefsSelector prefs={dietaryPrefs} onToggle={onTogglePref} />
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
              {t('common:whatsInFridge')}
            </h3>
            <IngredientsInput
              value={ingredients}
              onChange={onIngredientsChange}
              image={image}
              onImageUpload={onImageUpload}
              onImageRemove={onImageRemove}
              isRecognizing={isRecognizing}
            />
          </div>

          {/* Decide Button - only show in classic mode before first result */}
          {appMode === 'classic' && !hasInitialResult && (
            <DecideButton onClick={onDecide} isLoading={isLoading} />
          )}

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-center font-bold">{error}</p>
          )}

          {/* Auto-update hint */}
          {hasInitialResult && (
            <div className="text-center py-2 text-xs text-gray-400 font-medium">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                {t('common:autoUpdating')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
