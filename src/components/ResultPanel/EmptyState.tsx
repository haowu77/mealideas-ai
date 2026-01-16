'use client';

import { useTranslation } from '@/lib/i18n';

export const EmptyState = () => {
  const { t } = useTranslation('common');

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] md:min-h-[500px] text-center px-8">
      {/* Animated food icons */}
      <div className="flex items-center gap-4 mb-6">
        <span className="text-4xl animate-bounce" style={{ animationDelay: '0ms' }}>🍳</span>
        <span className="text-5xl animate-bounce" style={{ animationDelay: '150ms' }}>🍽️</span>
        <span className="text-4xl animate-bounce" style={{ animationDelay: '300ms' }}>🥗</span>
      </div>

      <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-3">
        {t('emptyState.title', 'Get Your Perfect Meal Idea')}
      </h1>

      <p className="text-gray-500 font-medium max-w-xs mb-6 leading-relaxed">
        {t('emptyState.description', "Pick your mood, and we'll decide the rest. No options, no scrolling — just one perfect answer.")}
      </p>

      {/* Visual hint */}
      <div className="flex items-center gap-3 text-orange-500">
        <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="text-sm font-bold">{t('emptyState.hint', 'Start from the panel')}</span>
      </div>

      <div className="mt-8 flex items-center gap-2 text-gray-300">
        <div className="w-8 h-[2px] bg-gray-200"></div>
        <span className="text-[10px] font-black uppercase tracking-widest">
          {t('emptyState.tagline', 'No more decisions')}
        </span>
        <div className="w-8 h-[2px] bg-gray-200"></div>
      </div>
    </div>
  );
};
