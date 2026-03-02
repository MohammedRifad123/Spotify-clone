// @ts-check

import { createPlayerController } from '../features/player/playerLogic.js';
import { TRACKS } from '../features/player/models.js';

/**
 * Framework-agnostic "hook" that wires a player controller
 * for a given audio element.
 *
 * @param {HTMLAudioElement} audio
 * @param {(state: import('../features/player/playerLogic.js').PlayerState, track: import('../features/player/models.js').Track) => void} onStateChange
 */
export function usePlayerController(audio, onStateChange) {
  return createPlayerController(audio, onStateChange, TRACKS);
}

