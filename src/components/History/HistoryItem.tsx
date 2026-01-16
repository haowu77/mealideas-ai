'use client';

import { useTranslation } from '@/lib/i18n';
import { HistoryRecord } from '@/types/history';
import { FavoriteButton } from './FavoriteButton';

interface HistoryItemProps {
  record: HistoryRecord;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export const HistoryItem = ({
  record,
  onToggleFavorite,
  onDelete,
}: HistoryItemProps) => {
  const { t, i18n } = useTranslation('history');

  const formatDate = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return `${t('today')} ${date.toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' })}`;
    } else if (days === 1) {
      return `${t('yesterday')} ${date.toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' })}`;
    } else if (days < 7) {
      return t('daysAgo', { count: days });
    } else {
      return date.toLocaleDateString(i18n.language, { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              record.recommendation.isTakeout
                ? 'bg-purple-100 text-purple-600'
                : 'bg-green-100 text-green-600'
            }`}>
              {record.recommendation.isTakeout ? t('takeout') : t('cook')}
            </span>
            <span className="text-[10px] text-gray-400">{formatDate(record.timestamp)}</span>
          </div>
          <h4 className="font-bold text-gray-900 text-lg truncate">
            {record.recommendation.mealName}
          </h4>
          <p className="text-sm text-gray-500 truncate">
            {record.recommendation.reason}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <FavoriteButton
            isFavorite={record.isFavorite}
            onClick={() => onToggleFavorite(record.id)}
            size="sm"
          />
          <button
            onClick={() => onDelete(record.id)}
            className="w-6 h-6 rounded-full flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
