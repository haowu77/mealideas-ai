'use client';

import { ChangeEvent } from 'react';
import { useTranslation } from '@/lib/i18n';

interface IngredientsInputProps {
  value: string;
  onChange: (value: string) => void;
  image: string | null;
  onImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onImageRemove: () => void;
  isRecognizing: boolean;
}

export const IngredientsInput = ({
  value,
  onChange,
  image,
  onImageUpload,
  onImageRemove,
  isRecognizing,
}: IngredientsInputProps) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      {/* Text Input */}
      <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 focus-within:ring-2 focus-within:ring-orange-200 transition-all">
        <textarea
          className="w-full p-4 bg-transparent rounded-2xl outline-none min-h-[100px] text-lg font-medium text-gray-700 placeholder:text-gray-300 resize-none"
          placeholder={t('common:ingredientsPlaceholder')}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>

      {/* Image Preview */}
      {image && (
        <div className="relative rounded-2xl overflow-hidden border-2 border-orange-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt="Fridge scan"
            className="w-full h-48 object-cover"
            loading="lazy"
            decoding="async"
          />
          {isRecognizing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="animate-spin text-3xl mb-2">🔍</div>
                <span className="text-sm font-bold">{t('common:recognizing')}</span>
              </div>
            </div>
          )}
          <button
            onClick={onImageRemove}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white w-8 h-8 rounded-full flex items-center justify-center transition-all"
          >
            ✕
          </button>
        </div>
      )}

      {/* Upload Button */}
      <label className="block bg-white p-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-orange-400 transition-all cursor-pointer">
        <input
          type="file"
          accept="image/*"
          onChange={onImageUpload}
          className="hidden"
        />
        <div className="flex flex-col items-center justify-center text-gray-400 hover:text-orange-500">
          <span className="text-2xl mb-1">{image ? '🔄' : '📷'}</span>
          <span className="text-[10px] uppercase tracking-widest font-bold">
            {image ? t('common:replacePhoto') : t('common:fridgeScan')}
          </span>
        </div>
      </label>
    </div>
  );
};
