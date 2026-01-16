'use client';

import { HistoryRecord, HistoryStorage, HISTORY_STORAGE_KEY, HISTORY_VERSION, RecordFeedback } from '@/types/history';

// Maximum size for image data to store (skip base64 images which are typically 2MB+)
const MAX_IMAGE_SIZE = 1000;

// Strip large base64 images from recommendation before storing
const sanitizeForStorage = <T extends { recommendation?: { image?: string } }>(record: T): T => {
  if (record.recommendation?.image) {
    const imageSize = record.recommendation.image.length;
    if (imageSize > MAX_IMAGE_SIZE || record.recommendation.image.startsWith('data:')) {
      return {
        ...record,
        recommendation: {
          ...record.recommendation,
          image: '',
        },
      };
    }
  }
  return record;
};

const getStorage = (): HistoryStorage => {
  if (typeof window === 'undefined') {
    return { version: HISTORY_VERSION, records: [] };
  }
  try {
    const data = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!data) {
      return { version: HISTORY_VERSION, records: [] };
    }
    const parsed = JSON.parse(data);
    if (parsed.version !== HISTORY_VERSION) {
      return { version: HISTORY_VERSION, records: parsed.records || [] };
    }
    return parsed;
  } catch {
    return { version: HISTORY_VERSION, records: [] };
  }
};

const saveStorage = (storage: HistoryStorage): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(storage));
};

export const getAllRecords = (): HistoryRecord[] => {
  return getStorage().records;
};

export const addRecord = (record: Omit<HistoryRecord, 'id' | 'timestamp' | 'isFavorite'>): HistoryRecord => {
  const storage = getStorage();
  const sanitizedRecord = sanitizeForStorage(record);

  const newRecord: HistoryRecord = {
    ...sanitizedRecord,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    isFavorite: false,
  };
  storage.records.unshift(newRecord);

  if (storage.records.length > 50) {
    storage.records = storage.records.slice(0, 50);
  }

  try {
    saveStorage(storage);
  } catch (e) {
    console.warn('Storage quota exceeded, clearing old records...');
    storage.records = storage.records.slice(0, 10);
    try {
      saveStorage(storage);
    } catch {
      storage.records = [newRecord];
      saveStorage(storage);
    }
  }

  return newRecord;
};

export const toggleFavorite = (id: string): HistoryRecord | null => {
  const storage = getStorage();
  const record = storage.records.find(r => r.id === id);
  if (record) {
    record.isFavorite = !record.isFavorite;
    saveStorage(storage);
    return record;
  }
  return null;
};

export const deleteRecord = (id: string): boolean => {
  const storage = getStorage();
  const index = storage.records.findIndex(r => r.id === id);
  if (index !== -1) {
    storage.records.splice(index, 1);
    saveStorage(storage);
    return true;
  }
  return false;
};

export const clearAllRecords = (): void => {
  saveStorage({ version: HISTORY_VERSION, records: [] });
};

export const getFavorites = (): HistoryRecord[] => {
  return getStorage().records.filter(r => r.isFavorite);
};

export const updateFeedback = (id: string, feedback: Partial<RecordFeedback>): HistoryRecord | null => {
  const storage = getStorage();
  const record = storage.records.find(r => r.id === id);
  if (record) {
    record.feedback = {
      ...record.feedback,
      ...feedback,
    };
    saveStorage(storage);
    return record;
  }
  return null;
};

export const getRecordsNeedingFollowUp = (): HistoryRecord[] => {
  const now = Date.now();
  const oneDayAgo = now - 24 * 60 * 60 * 1000;
  const twoDaysAgo = now - 48 * 60 * 60 * 1000;

  return getStorage().records.filter(r => {
    const recordTime = new Date(r.timestamp).getTime();
    return (
      recordTime < oneDayAgo &&
      recordTime > twoDaysAgo &&
      r.feedback?.initialRating &&
      !r.feedback?.followUp
    );
  });
};
