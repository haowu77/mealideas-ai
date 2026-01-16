'use client';

import { useTranslation } from '@/lib/i18n';
import { InitialFeedback } from '@/types/history';

interface FeedbackRatingProps {
  onFeedback: (rating: InitialFeedback) => void;
  currentRating?: InitialFeedback;
}

export const FeedbackRating = ({
  onFeedback,
  currentRating,
}: FeedbackRatingProps) => {
  const { t } = useTranslation('common');

  const options: { value: InitialFeedback; emoji: string; labelKey: string }[] = [
    { value: 'want_to_try', emoji: '😍', labelKey: 'feedback.wantToTry' },
    { value: 'okay', emoji: '😐', labelKey: 'feedback.okay' },
    { value: 'not_interested', emoji: '😅', labelKey: 'feedback.notInterested' },
  ];

  if (currentRating) {
    const selected = options.find(o => o.value === currentRating);
    return (
      <div className="bg-green-50 rounded-xl p-4 text-center">
        <p className="text-sm text-green-700 font-medium">
          {selected?.emoji} {t('feedback.thanks')}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-sm text-gray-500 font-medium text-center mb-3">
        {t('feedback.howDoYouFeel')}
      </p>
      <div className="flex justify-center gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onFeedback(option.value)}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all"
          >
            <span className="text-2xl">{option.emoji}</span>
            <span className="text-xs font-medium text-gray-600">
              {t(option.labelKey)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
