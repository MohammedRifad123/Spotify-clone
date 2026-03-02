import { useUiStore } from '../store/useUiStore';

/**
 * Global helpers for reporting errors to the UI layer.
 * Can be called from API clients, audio engine, etc.
 */

export function reportNetworkError(message: string) {
  const store = useUiStore.getState();
  store.setNetworkError(message);
  store.pushToast('error', message);
}

export function reportAudioError(message: string) {
  const store = useUiStore.getState();
  store.pushToast('error', message);
}

export function showInfoToast(message: string) {
  const store = useUiStore.getState();
  store.pushToast('info', message);
}

export function showSuccessToast(message: string) {
  const store = useUiStore.getState();
  store.pushToast('success', message);
}

