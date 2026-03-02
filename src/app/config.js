// @ts-check

/**
 * @typedef {Object} AppConfig
 * @property {string} apiBaseUrl
 * @property {boolean} useMockApi
 */

/** @type {AppConfig} */
const defaultConfig = {
  apiBaseUrl: 'https://api.example.com',
  useMockApi: true,
};

/**
 * Optional runtime overrides can be attached to window.__SPOTIFY_CONFIG__
 * before the script loads.
 *
 * @typedef {Partial<AppConfig>} PartialAppConfig
 */

/**
 * @returns {AppConfig}
 */
export function getConfig() {
  /** @type {PartialAppConfig | undefined} */
  // @ts-ignore – extended window shape for runtime config
  const runtimeConfig = typeof window !== 'undefined' ? window.__SPOTIFY_CONFIG__ : undefined;

  return {
    ...defaultConfig,
    ...(runtimeConfig || {}),
  };
}

