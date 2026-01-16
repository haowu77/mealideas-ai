'use client';

import { useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { HistoryRecord } from '@/types/history';
import { HistoryItem } from './HistoryItem';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  records: HistoryRecord[];
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryPanel = ({
  isOpen,
  onClose,
  records,
  onToggleFavorite,
  onDelete,
  onClearAll,
}: HistoryPanelProps) => {
  const { t } = useTranslation(['history', 'common']);
  const [activeTab, setActiveTab] = useState<'all' | 'favorites'>('all');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredRecords = activeTab === 'favorites'
    ? records.filter(r => r.isFavorite)
    : records;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-gray-50 shadow-2xl z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-900">{t('history:title')}</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {t('history:all')} ({records.length})
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === 'favorites'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {t('history:favorites')} ({records.filter(r => r.isFavorite).length})
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="h-[calc(100%-180px)] overflow-y-auto p-4 space-y-3">
          {filteredRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <span className="text-6xl mb-4">
                {activeTab === 'favorites' ? '💔' : '🍽️'}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {activeTab === 'favorites' ? t('history:favoritesEmpty') : t('history:empty')}
              </h3>
              <p className="text-gray-400 text-sm">
                {activeTab === 'favorites'
                  ? t('history:favoritesEmptyDescription')
                  : t('history:emptyDescription')}
              </p>
            </div>
          ) : (
            filteredRecords.map(record => (
              <HistoryItem
                key={record.id}
                record={record}
                onToggleFavorite={onToggleFavorite}
                onDelete={onDelete}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {records.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4">
            {showClearConfirm ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 flex-1">{t('history:clearConfirm')}</span>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {t('common:cancel')}
                </button>
                <button
                  onClick={() => {
                    onClearAll();
                    setShowClearConfirm(false);
                  }}
                  className="px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  {t('history:clearAll')}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="w-full py-3 text-sm font-bold text-gray-400 hover:text-red-500 transition-colors"
              >
                {t('history:clearHistory')}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
};
