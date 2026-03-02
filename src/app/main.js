// @ts-check

import { initPlayerUI } from '../features/player/playerView.js';
import { startNetworkMonitor } from './networkMonitor.ts';

/**
 * Bootstraps all application features.
 */
export function bootstrap() {
  // Global network / offline tracking
  startNetworkMonitor();

  // Player UI
  initPlayerUI(document);
}

// Auto-bootstrap on DOM ready for convenience
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    bootstrap();
  });
} else {
  bootstrap();
}

