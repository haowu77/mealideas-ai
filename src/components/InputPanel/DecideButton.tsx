'use client';

import { useTranslation } from '@/lib/i18n';

interface DecideButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const DecideButton = ({
  onClick,
  disabled = false,
  isLoading = false
}: DecideButtonProps) => {
  const { t } = useTranslation();

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-5 font-black text-xl rounded-2xl shadow-2xl shadow-orange-200 transition-all active:scale-95 ${
        disabled || isLoading
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
          : 'bg-orange-500 hover:bg-orange-600 text-white'
      }`}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="animate-spin">🍳</span>
          {t('common:thinking')}
        </span>
      ) : (
        t('common:decideForMe')
      )}
    </button>
  );
};
