import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
// In a React Native app you would import AsyncStorage:
// import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SearchState {
  query: string;
  recent: string[];
  trending: string[];
}

export interface SearchActions {
  setQuery: (q: string) => void;
  addRecent: (q: string) => void;
  clearRecent: () => void;
}

export type SearchStore = SearchState & SearchActions;

// Placeholder storage: swap to AsyncStorage when using React Native.
const memoryStorage = (() => {
  let data: Record<string, string> = {};
  return {
    getItem: async (name: string) => data[name] ?? null,
    setItem: async (name: string, value: string) => {
      data[name] = value;
    },
    removeItem: async (name: string) => {
      delete data[name];
    },
  };
})();

export const useSearchStore = create<SearchStore>()(
  persist(
    (set, get) => ({
      query: '',
      recent: [],
      trending: ['Top Hits', 'New Releases', 'Chill', 'Workout', 'Focus'],

      setQuery: (q) => set({ query: q }),

      addRecent: (q) => {
        const value = q.trim();
        if (!value) return;
        const existing = get().recent;
        const next = [value, ...existing.filter((x) => x.toLowerCase() !== value.toLowerCase())];
        set({ recent: next.slice(0, 10) }); // keep last 10
      },

      clearRecent: () => set({ recent: [] }),
    }),
    {
      name: 'search-store',
      storage: createJSONStorage(() => memoryStorage),
    },
  ),
);

