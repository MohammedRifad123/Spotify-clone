import { useUiStore } from '../store/useUiStore';

/**
 * Starts listeners for global online/offline events.
 * Call once during app bootstrap.
 */
export function startNetworkMonitor() {
  if (typeof window === 'undefined') return;

  const applyStatus = () => {
    const online = window.navigator.onLine;
    const store = useUiStore.getState();
    if (online) {
      store.setOnline();
      store.pushToast('info', 'Back online');
    } else {
      store.setOffline();
      store.pushToast('error', 'You are offline');
    }
  };

  window.addEventListener('online', applyStatus);
  window.addEventListener('offline', applyStatus);

  // Initial state
  applyStatus();
}

