// @ts-check

/**
 * Design tokens and theme definitions.
 * Multiple themes share the same shape so you can
 * switch them at runtime via React Context.
 */

/**
 * @typedef {Object} ThemeColors
 * @property {string} background
 * @property {string} backgroundElevated
 * @property {string} accent
 * @property {string} accentSoft
 * @property {string} textPrimary
 * @property {string} textSecondary
 * @property {string} borderSubtle
 * @property {string} danger
 */

/**
 * @typedef {Object} ThemeRadii
 * @property {number} pill
 * @property {number} card
 * @property {number} chip
 */

/**
 * @typedef {Object} ThemeShadows
 * @property {string} soft
 */

/**
 * @typedef {Object} ThemeDefinition
 * @property {string} id
 * @property {string} name
 * @property {ThemeColors} colors
 * @property {ThemeRadii} radii
 * @property {ThemeShadows} shadows
 */

export const themeIds = {
  DARK: 'dark',
  AMOLED: 'amoled',
  SOFT_DARK: 'softDark',
};

/** @type {Record<string, ThemeDefinition>} */
export const themeTokens = {
  dark: {
    id: themeIds.DARK,
    name: 'Dark',
    colors: {
      background: '#000000',
      backgroundElevated: '#121212',
      accent: '#1db954',
      accentSoft: '#1ed760',
      textPrimary: '#ffffff',
      textSecondary: '#b3b3b3',
      borderSubtle: '#282828',
      danger: '#f87171',
    },
    radii: {
      pill: 999,
      card: 12,
      chip: 999,
    },
    shadows: {
      soft: '0 8px 20px rgba(0,0,0,0.2)',
    },
  },
  amoled: {
    id: themeIds.AMOLED,
    name: 'AMOLED',
    colors: {
      background: '#000000',
      backgroundElevated: '#050505',
      accent: '#1db954',
      accentSoft: '#1ed760',
      textPrimary: '#ffffff',
      textSecondary: '#a3a3a3',
      borderSubtle: '#111111',
      danger: '#f87171',
    },
    radii: {
      pill: 999,
      card: 12,
      chip: 999,
    },
    shadows: {
      soft: '0 0 0 rgba(0,0,0,0)',
    },
  },
  softDark: {
    id: themeIds.SOFT_DARK,
    name: 'Soft Dark',
    colors: {
      background: '#050509',
      backgroundElevated: '#15151c',
      accent: '#1db954',
      accentSoft: '#45e07c',
      textPrimary: '#f9fafb',
      textSecondary: '#cbd5f5',
      borderSubtle: '#20202a',
      danger: '#fb7185',
    },
    radii: {
      pill: 999,
      card: 16,
      chip: 999,
    },
    shadows: {
      soft: '0 18px 40px rgba(15,23,42,0.55)',
    },
  },
};

export const defaultThemeId = themeIds.DARK;

// Backwards‑compatible single‑theme exports (default: dark)
export const colors = themeTokens[defaultThemeId].colors;
export const radii = themeTokens[defaultThemeId].radii;
export const shadows = themeTokens[defaultThemeId].shadows;

