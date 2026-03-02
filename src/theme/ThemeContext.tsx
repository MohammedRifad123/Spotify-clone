import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { themeTokens, defaultThemeId } from './theme';

export type ThemeId = keyof typeof themeTokens;
export type ThemeDefinition = (typeof themeTokens)[ThemeId];

type ThemeContextValue = {
  themeId: ThemeId;
  theme: ThemeDefinition;
  setTheme: (id: ThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = 'spotify_theme';

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeId, setThemeId] = useState<ThemeId>(defaultThemeId as ThemeId);

  // Optional persistence (localStorage on web; safe‑guarded for other envs)
  useEffect(() => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (stored && themeTokens[stored]) {
        setThemeId(stored);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSetTheme = (id: ThemeId) => {
    if (!themeTokens[id]) return;
    setThemeId(id);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, id);
      }
    } catch {
      // ignore
    }
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeId,
      theme: themeTokens[themeId],
      setTheme: handleSetTheme,
    }),
    [themeId],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

