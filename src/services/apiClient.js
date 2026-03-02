// @ts-check

import { getConfig } from '../app/config.js';

/**
 * Centralized API client for the app.
 */

/**
 * @typedef {import('../app/config.js').AppConfig} AppConfig
 */

/**
 * @template T
 * @param {string} path
 * @param {RequestInit} [init]
 * @returns {Promise<T>}
 */
export async function apiGet(path, init) {
  const config = /** @type {AppConfig} */ (getConfig());
  const baseUrl = config.apiBaseUrl.replace(/\/+$/, '');
  const url = `${baseUrl}/${path.replace(/^\/+/, '')}`;

  const response = await fetch(url, {
    method: 'GET',
    ...init,
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  return /** @type {Promise<T>} */ (response.json());
}

