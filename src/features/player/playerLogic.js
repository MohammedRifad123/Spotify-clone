// @ts-check

import { TRACKS } from './models.js';
import { reportAudioError } from '../../services/errorHandler.ts';

/**
 * @typedef {import('./models.js').Track} Track
 */

/**
 * @typedef {Object} PlayerState
 * @property {number} currentIndex
 * @property {boolean} isPlaying
 * @property {number} progressPercent
 */

/**
 * Pure player controller that knows nothing about the DOM.
 *
 * @param {HTMLAudioElement} audio
 * @param {(state: PlayerState, currentTrack: Track) => void} onStateChange
 * @param {Track[]} [tracks]
 */
export function createPlayerController(audio, onStateChange, tracks = TRACKS) {
  /** @type {PlayerState} */
  let state = {
    currentIndex: 0,
    isPlaying: false,
    progressPercent: 0,
  };

  /**
   * @param {Partial<PlayerState>} partial
   */
  function setState(partial) {
    state = { ...state, ...partial };
    const currentTrack = tracks[state.currentIndex];
    onStateChange(state, currentTrack);
  }

  function loadTrack(index) {
    if (index < 0 || index >= tracks.length) return;
    state.currentIndex = index;
    audio.src = tracks[index].audioSrc;
    audio.currentTime = 0;
    setState({ progressPercent: 0 });
  }

  function play() {
    if (!tracks.length) return;
    audio.play();
    setState({ isPlaying: true });
  }

  function pause() {
    audio.pause();
    setState({ isPlaying: false });
  }

  function togglePlayPause() {
    if (audio.paused) {
      play();
    } else {
      pause();
    }
  }

  function next() {
    const nextIndex = state.currentIndex >= tracks.length - 1 ? 0 : state.currentIndex + 1;
    loadTrack(nextIndex);
    play();
  }

  function previous() {
    const prevIndex = state.currentIndex <= 0 ? tracks.length - 1 : state.currentIndex - 1;
    loadTrack(prevIndex);
    play();
  }

  /**
   * @param {number} percent 0–100
   */
  function seekToPercent(percent) {
    if (isNaN(audio.duration) || audio.duration <= 0) return;
    const nextTime = (percent / 100) * audio.duration;
    audio.currentTime = nextTime;
    setState({ progressPercent: percent });
  }

  // Wire audio events to state updates
  audio.addEventListener('timeupdate', () => {
    if (isNaN(audio.duration) || audio.duration <= 0) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    setState({ progressPercent: percent });
  });

  audio.addEventListener('ended', () => {
    next();
  });

  audio.addEventListener('error', () => {
    // Graceful audio failure: pause, show message, and try next track
    try {
      pause();
    } catch {
      // ignore
    }
    reportAudioError('Audio playback failed. Skipping to the next track.');
    try {
      next();
    } catch {
      // ignore
    }
  });

  // Initial load
  if (tracks.length) {
    loadTrack(0);
  }

  return {
    getState: () => state,
    getCurrentTrack: () => tracks[state.currentIndex],
    togglePlayPause,
    playTrackAtIndex: (index) => {
      loadTrack(index);
      play();
    },
    next,
    previous,
    seekToPercent,
  };
}

