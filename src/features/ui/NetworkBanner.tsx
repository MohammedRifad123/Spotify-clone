import React from 'react';
import { useUiStore } from '../../store/useUiStore';
import { useTheme } from '../../theme/ThemeContext';

type NetworkBannerProps = {
  onRetry?: () => void;
};

export const NetworkBanner: React.FC<NetworkBannerProps> = ({ onRetry }) => {
  const { isOffline, lastNetworkError } = useUiStore((state) => ({
    isOffline: state.isOffline,
    lastNetworkError: state.lastNetworkError,
  }));
  const { theme } = useTheme();

  if (!isOffline && !lastNetworkError) return null;

  const message = isOffline
    ? 'You are offline. Some features may be unavailable.'
    : lastNetworkError ?? '';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '8px 16px',
        background: isOffline ? '#b91c1c' : '#92400e',
        color: '#fff',
        fontSize: 13,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 9999,
      }}
    >
      <span>{message}</span>
      {onRetry && !isOffline && (
        <button
          type="button"
          onClick={onRetry}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '6px 12px',
            background: theme.colors.backgroundElevated,
            color: theme.colors.textPrimary,
            cursor: 'pointer',
            fontSize: 12,
          }}
        >
          Retry
        </button>
      )}
    </div>
  );
};

