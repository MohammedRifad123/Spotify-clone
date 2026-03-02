import { create } from 'zustand';

export type ToastKind = 'info' | 'success' | 'error';

export type Toast = {
  id: string;
  kind: ToastKind;
  message: string;
};

export interface UiState {
  isOffline: boolean;
  lastNetworkError: string | null;
  toasts: Toast[];
}

export interface UiActions {
  setOffline: () => void;
  setOnline: () => void;
  setNetworkError: (message: string) => void;
  clearNetworkError: () => void;
  pushToast: (kind: ToastKind, message: string) => string;
  removeToast: (id: string) => void;
}

export type UiStore = UiState & UiActions;

export const useUiStore = create<UiStore>((set, get) => ({
  isOffline: false,
  lastNetworkError: null,
  toasts: [],

  setOffline: () => set({ isOffline: true }),

  setOnline: () =>
    set({
      isOffline: false,
      lastNetworkError: null,
    }),

  setNetworkError: (message) =>
    set({
      lastNetworkError: message,
    }),

  clearNetworkError: () => set({ lastNetworkError: null }),

  pushToast: (kind, message) => {
    const id = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const next = [...get().toasts, { id, kind, message }];
    set({ toasts: next });
    return id;
  },

  removeToast: (id) =>
    set({
      toasts: get().toasts.filter((t) => t.id !== id),
    }),
}));

