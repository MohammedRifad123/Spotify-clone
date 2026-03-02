import React, { useEffect, useState } from 'react';
import { useTheme, type ThemeId } from '../../theme/ThemeContext';
import { themeTokens } from '../../theme/theme';
import { useAuth } from '../auth/AuthContext';

const THEME_OPTIONS: { id: ThemeId; title: string; subtitle: string }[] = [
  { id: 'dark', title: 'Dark', subtitle: 'Spotify default dark theme' },
  { id: 'amoled', title: 'AMOLED', subtitle: 'True black for OLED screens' },
  { id: 'softDark', title: 'Soft Dark', subtitle: 'Softer contrast, subtle glow' },
];

const APP_VERSION =
  (typeof process !== 'undefined' &&
    // @ts-ignore build-time env if available
    (process.env.APP_VERSION as string | undefined)) ||
  '1.0.0';

function formatBytes(bytes: number): string {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(1)} ${units[i]}`;
}

function estimateStorageUsage(): number {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 0;
    let total = 0;
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      const value = window.localStorage.getItem(key);
      if (value) {
        total += key.length + value.length;
      }
    }
    return total;
  } catch {
    return 0;
  }
}

export const SettingsScreen: React.FC = () => {
  const { themeId, setTheme, theme } = useTheme();
  const { user, logout } = useAuth();
  const [storageBytes, setStorageBytes] = useState(0);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    setStorageBytes(estimateStorageUsage());
  }, []);

  const handleClearCache = () => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      setClearing(true);
      window.localStorage.clear();
      setStorageBytes(0);
    } finally {
      setClearing(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.colors.background,
        color: theme.colors.textPrimary,
        padding: 24,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>Settings</h1>

      {/* Account */}
      <section style={{ maxWidth: 520, marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, marginBottom: 8 }}>Account</h2>
        <div
          style={{
            padding: 16,
            borderRadius: 12,
            border: `1px solid ${theme.colors.borderSubtle}`,
            background: theme.colors.backgroundElevated,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>
              {user?.displayName || user?.email || 'Not signed in'}
            </div>
            {user?.email && (
              <div
                style={{
                  fontSize: 13,
                  color: theme.colors.textSecondary,
                  marginTop: 2,
                }}
              >
                {user.email}
              </div>
            )}
          </div>

          {user && (
            <button
              type="button"
              onClick={() => void logout()}
              style={{
                borderRadius: 999,
                border: 'none',
                padding: '8px 14px',
                background: theme.colors.borderSubtle,
                color: theme.colors.textPrimary,
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              Logout
            </button>
          )}
        </div>
      </section>

      {/* Appearance */}
      <section style={{ maxWidth: 520, marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, marginBottom: 8 }}>Appearance</h2>
        <p
          style={{
            color: theme.colors.textSecondary,
            marginBottom: 16,
            fontSize: 14,
          }}
        >
          Choose which theme to use across the app.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {THEME_OPTIONS.map((option) => {
            const selected = option.id === themeId;
            const optionTheme = themeTokens[option.id];

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setTheme(option.id)}
                style={{
                  borderRadius: optionTheme.radii.card,
                  border: `1px solid ${
                    selected ? theme.colors.accent : theme.colors.borderSubtle
                  }`,
                  padding: 14,
                  background: selected
                    ? `linear-gradient(135deg, ${optionTheme.colors.backgroundElevated}, #111827)`
                    : optionTheme.colors.backgroundElevated,
                  color: theme.colors.textPrimary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  boxShadow: selected ? optionTheme.shadows.soft : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: `radial-gradient(circle at top left, ${optionTheme.colors.accentSoft}, ${optionTheme.colors.backgroundElevated})`,
                    }}
                  />
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{option.title}</div>
                    <div
                      style={{
                        fontSize: 13,
                        color: theme.colors.textSecondary,
                        marginTop: 2,
                      }}
                    >
                      {option.subtitle}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    border: `2px solid ${
                      selected ? theme.colors.accent : theme.colors.borderSubtle
                    }`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {selected && (
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 999,
                        background: theme.colors.accent,
                      }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Storage & cache */}
      <section style={{ maxWidth: 520, marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, marginBottom: 8 }}>Storage</h2>
        <p
          style={{
            color: theme.colors.textSecondary,
            marginBottom: 8,
            fontSize: 14,
          }}
        >
          App data stored on this device.
        </p>

        <div
          style={{
            padding: 16,
            borderRadius: 12,
            border: `1px solid ${theme.colors.borderSubtle}`,
            background: theme.colors.backgroundElevated,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 14 }}>Storage used</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>
              {formatBytes(storageBytes)}
            </span>
          </div>

          <div
            style={{
              height: 6,
              borderRadius: 999,
              background: theme.colors.borderSubtle,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.min(100, (storageBytes / (5 * 1024 * 1024)) * 100)}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${theme.colors.accent}, ${theme.colors.accentSoft})`,
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          <button
            type="button"
            onClick={handleClearCache}
            disabled={clearing}
            style={{
              alignSelf: 'flex-start',
              marginTop: 4,
              borderRadius: 999,
              border: 'none',
              padding: '8px 14px',
              background: theme.colors.borderSubtle,
              color: theme.colors.textPrimary,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            {clearing ? 'Clearing…' : 'Clear cache'}
          </button>
        </div>
      </section>

      {/* App info */}
      <section style={{ maxWidth: 520 }}>
        <h2 style={{ fontSize: 18, marginBottom: 8 }}>About</h2>
        <div
          style={{
            padding: 16,
            borderRadius: 12,
            border: `1px solid ${theme.colors.borderSubtle}`,
            background: theme.colors.backgroundElevated,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 14 }}>App version</span>
          <span style={{ fontSize: 14, fontWeight: 600 }}>{APP_VERSION}</span>
        </div>
      </section>
    </div>
  );
};

