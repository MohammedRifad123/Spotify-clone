import React, { useEffect } from 'react';
import { useUiStore } from '../../store/useUiStore';
import { useTheme } from '../../theme/ThemeContext';

const AUTO_DISMISS_MS = 4000;

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useUiStore((state) => ({
    toasts: state.toasts,
    removeToast: state.removeToast,
  }));
  const { theme } = useTheme();

  useEffect(() => {
    if (!toasts.length) return;

    const timers = toasts.map((toast) =>
      setTimeout(() => {
        removeToast(toast.id);
      }, AUTO_DISMISS_MS),
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts, removeToast]);

  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: 'fixed',
        right: 16,
        bottom: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 10000,
      }}
    >
      {toasts.map((toast) => {
        const isError = toast.kind === 'error';
        const isSuccess = toast.kind === 'success';

        const bg = isError
          ? 'rgba(248, 113, 113, 0.12)'
          : isSuccess
          ? 'rgba(52, 211, 153, 0.12)'
          : theme.colors.backgroundElevated;

        const border = isError
          ? 'rgba(248, 113, 113, 0.8)'
          : isSuccess
          ? 'rgba(52, 211, 153, 0.9)'
          : theme.colors.borderSubtle;

        return (
          <div
            key={toast.id}
            style={{
              minWidth: 260,
              maxWidth: 360,
              padding: '10px 12px',
              borderRadius: 999,
              background: bg,
              border: `1px solid ${border}`,
              color: theme.colors.textPrimary,
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: theme.shadows.soft,
            }}
          >
            <span
              style={{
                marginRight: 12,
                color: theme.colors.textPrimary,
              }}
            >
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              style={{
                border: 'none',
                background: 'transparent',
                color: theme.colors.textSecondary,
                cursor: 'pointer',
                fontSize: 11,
              }}
            >
              Close
            </button>
          </div>
        );
      })}
    </div>
  );
};

