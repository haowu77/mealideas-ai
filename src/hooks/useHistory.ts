'use client';

import { useState, useCallback, useEffect } from 'react';
import { HistoryRecord, RecordFeedback } from '@/types/history';
import { Recommendation, Mood, DietaryPrefs } from '@/types';
import * as historyStorage from '@/lib/history';

export const useHistory = () => {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load records on mount
  useEffect(() => {
    setRecords(historyStorage.getAllRecords());
    setIsLoading(false);
  }, []);

  const addRecord = useCallback((
    recommendation: Recommendation,
    userContext: { mood: Mood; prefs: DietaryPrefs; ingredients: string }
  ) => {
    const newRecord = historyStorage.addRecord({ recommendation, userContext });
    setRecords(prev => [newRecord, ...prev]);
    return newRecord;
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    const updated = historyStorage.toggleFavorite(id);
    if (updated) {
      setRecords(prev => prev.map(r => r.id === id ? updated : r));
    }
  }, []);

  const deleteRecord = useCallback((id: string) => {
    if (historyStorage.deleteRecord(id)) {
      setRecords(prev => prev.filter(r => r.id !== id));
    }
  }, []);

  const clearAll = useCallback(() => {
    historyStorage.clearAllRecords();
    setRecords([]);
  }, []);

  const updateFeedback = useCallback((id: string, feedback: Partial<RecordFeedback>) => {
    const updated = historyStorage.updateFeedback(id, feedback);
    if (updated) {
      setRecords(prev => prev.map(r => r.id === id ? updated : r));
    }
  }, []);

  const favorites = records.filter(r => r.isFavorite);

  return {
    records,
    favorites,
    isLoading,
    addRecord,
    toggleFavorite,
    deleteRecord,
    clearAll,
    updateFeedback,
  };
};
