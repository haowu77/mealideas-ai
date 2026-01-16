'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n';
import { THINKING_MESSAGES } from '@/lib/constants';

interface LoadingStateProps {
  fullSize?: boolean;
}

export const LoadingState = ({ fullSize = false }: LoadingStateProps) => {
  const { t } = useTranslation('results');
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % THINKING_MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!fullSize) {
    // Overlay mode for updates
    return (
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-3xl">
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 mb-4">
            <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-30"></div>
            <div className="absolute inset-2 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl animate-bounce">🍳</span>
            </div>
          </div>
          <p className="text-sm font-bold text-gray-600">{t('loading.updating')}</p>
        </div>
      </div>
    );
  }

  // Full size loading for initial load
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] md:min-h-[500px]">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-20"></div>
        <div className="absolute inset-4 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl shadow-orange-200 animate-bounce">
          <span className="text-5xl">🍴</span>
        </div>
      </div>
      <h2 className="text-2xl font-black text-gray-900 text-center tracking-tight px-6 h-8 flex items-center justify-center">
        {t('loading.calculating')}
      </h2>
      <p className="text-gray-400 mt-4 font-medium">
        {t('loading.subtitle')}
      </p>
    </div>
  );
};
