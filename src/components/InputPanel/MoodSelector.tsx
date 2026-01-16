'use client';

import { Mood } from '@/types';
import { MOOD_CONFIG } from '@/lib/constants';
import { useTranslation } from '@/lib/i18n';

const moodTranslationKeys: { [key: string]: string } = {
  'Random': 'random',
  'Exhausted': 'exhausted',
  'Indecisive': 'indecisive',
  'Comfort Seekers': 'comfort',
  'Fast & Focused': 'fast',
};

interface MoodSelectorProps {
  selected: Mood | null;
  onSelect: (mood: Mood) => void;
}

export const MoodSelector = ({ selected, onSelect }: MoodSelectorProps) => {
  const { t } = useTranslation('moods');

  return (
    <div className="flex flex-wrap gap-2">
      {MOOD_CONFIG.map(config => {
        const translationKey = moodTranslationKeys[config.id];
        return (
          <button
            key={config.id}
            onClick={() => onSelect(config.id)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
              selected === config.id
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            {config.icon} {translationKey ? t(`${translationKey}.label`, { defaultValue: config.label }) : config.label}
          </button>
        );
      })}
    </div>
  );
};
