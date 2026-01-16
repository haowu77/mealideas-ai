'use client';

import { useTranslation } from '@/lib/i18n';
import { StreakBadge } from './Challenge';
import { LanguageSelector } from './LanguageSelector';
import { AppMode } from '@/types';

interface HeaderProps {
  onLogoClick: () => void;
  onHistoryClick: () => void;
  onChallengeClick: () => void;
  appMode: AppMode;
  onModeToggle: () => void;
}

export const Header = ({
  onLogoClick,
  onHistoryClick,
  onChallengeClick,
  appMode,
  onModeToggle,
}: HeaderProps) => {
  const { t } = useTranslation();

  return (
    <header className="fixed top-0 left-0 right-0 p-6 md:p-8 flex justify-between items-center z-50 bg-gradient-to-b from-[#fafafa] to-transparent">
      <div
        className="text-gray-900 font-black text-2xl tracking-tighter hover:text-orange-500 transition-colors cursor-pointer"
        onClick={onLogoClick}
      >
        MEAL<span className="text-orange-500">.AI</span>
      </div>
      <div className="flex gap-2 items-center">
        {/* Mode Toggle */}
        <button
          onClick={onModeToggle}
          className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full border transition-all text-xs font-bold ${
            appMode === 'lazy'
              ? 'bg-gradient-to-r from-purple-100 to-orange-100 border-purple-200 text-purple-700'
              : 'bg-white/40 border-white/50 text-gray-600 hover:bg-white/60'
          }`}
          title={appMode === 'lazy' ? 'Switch to Classic Mode' : 'Switch to Lazy Mode'}
        >
          {appMode === 'lazy' ? (
            <>
              <span>✨</span>
              <span>{t('lazy')}</span>
            </>
          ) : (
            <>
              <span>🎯</span>
              <span>{t('classic')}</span>
            </>
          )}
        </button>
        <StreakBadge onClick={onChallengeClick} />
        <button
          onClick={onHistoryClick}
          className="w-10 h-10 bg-white/40 backdrop-blur-xl rounded-full border border-white/50 flex items-center justify-center hover:bg-white/60 transition-all"
          title="History"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <LanguageSelector />
        <div className="hidden md:flex bg-white/40 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/50 text-[10px] font-black text-gray-500 tracking-widest uppercase">
          {appMode === 'lazy' ? 'Zero Effort • Pure Magic' : 'No Choices • One Result'}
        </div>
      </div>
    </header>
  );
};
