'use client';

import { DietaryPrefs } from '@/types';
import { DIETARY_OPTIONS } from '@/lib/constants';
import { useTranslation } from '@/lib/i18n';

interface DietaryPrefsSelectorProps {
  prefs: DietaryPrefs;
  onToggle: (id: keyof DietaryPrefs) => void;
}

export const DietaryPrefsSelector = ({ prefs, onToggle }: DietaryPrefsSelectorProps) => {
  const { t } = useTranslation('dietary');

  return (
    <div className="flex flex-wrap gap-2">
      {DIETARY_OPTIONS.map(opt => (
        <button
          key={opt.id}
          onClick={() => onToggle(opt.id as keyof DietaryPrefs)}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
            prefs[opt.id as keyof DietaryPrefs]
              ? 'bg-orange-100 text-orange-600 border border-orange-200'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {opt.icon} {t(`${opt.id}.label`, { defaultValue: opt.label })}
        </button>
      ))}
    </div>
  );
};
