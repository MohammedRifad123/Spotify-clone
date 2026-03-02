// @ts-check

/**
 * Lightweight structured logger.
 */

/**
 * @param {string} message
 * @param {Record<string, unknown>} [meta]
 */
export function logInfo(message, meta) {
  if (meta) {
    // eslint-disable-next-line no-console
    console.info(`[INFO] ${message}`, meta);
  } else {
    // eslint-disable-next-line no-console
    console.info(`[INFO] ${message}`);
  }
}

/**
 * @param {string} message
 * @param {Error | Record<string, unknown>} [error]
 */
export function logError(message, error) {
  // eslint-disable-next-line no-console
  console.error(`[ERROR] ${message}`, error);
}

