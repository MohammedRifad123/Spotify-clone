import { create } from 'zustand';
import type { Track } from '../features/player/models';

export type RepeatMode = 'off' | 'context' | 'track';

export interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  queueIndex: number | null;
  isPlaying: boolean;
  /**
   * Current progress as a fraction between 0 and 1.
   */
  progress: number;
  shuffle: boolean;
  repeatMode: RepeatMode;
}

export interface PlayerActions {
  setQueue: (tracks: Track[], startIndex?: number) => void;
  playTrackNow: (track: Track, contextQueue?: Track[]) => void;
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  seek: (progress: number) => void;
  next: () => void;
  previous: () => void;
  toggleShuffle: () => void;
  cycleRepeatMode: () => void;
  onTrackEnded: () => void;
}

export type PlayerStore = PlayerState & PlayerActions;

function getNextIndex(state: PlayerState): number | null {
  const { queue, queueIndex, shuffle, repeatMode } = state;
  if (!queue.length) return null;

  const currentIndex = queueIndex ?? 0;

  if (shuffle) {
    // Simple Spotify-like shuffle: pick a random different track when possible.
    if (queue.length === 1) return currentIndex;
    let next = Math.floor(Math.random() * queue.length);
    if (next === currentIndex) {
      next = (next + 1) % queue.length;
    }
    return next;
  }

  if (currentIndex < queue.length - 1) {
    return currentIndex + 1;
  }

  // End of queue
  if (repeatMode === 'context') {
    return 0; // loop back to start
  }
  if (repeatMode === 'track') {
    return currentIndex; // repeat same track
  }
  return null; // stop
}

function getPreviousIndex(state: PlayerState): number | null {
  const { queue, queueIndex, repeatMode } = state;
  if (!queue.length) return null;
  const currentIndex = queueIndex ?? 0;

  if (currentIndex > 0) {
    return currentIndex - 1;
  }

  // At start of queue
  if (repeatMode === 'context') {
    return queue.length - 1; // wrap to end
  }
  return currentIndex; // restart same track
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentTrack: null,
  queue: [],
  queueIndex: null,
  isPlaying: false,
  progress: 0,
  shuffle: false,
  repeatMode: 'off',

  setQueue: (tracks, startIndex = 0) =>
    set(() => {
      const index = tracks.length ? Math.min(Math.max(startIndex, 0), tracks.length - 1) : null;
      return {
        queue: tracks,
        queueIndex: index,
        currentTrack: index !== null ? tracks[index] : null,
        isPlaying: !!tracks.length,
        progress: 0,
      };
    }),

  playTrackNow: (track, contextQueue) =>
    set((state) => {
      const queue = contextQueue && contextQueue.length ? contextQueue : state.queue;
      const index = queue.findIndex((t) => t.id === track.id);

      return {
        queue: queue.length ? queue : [track],
        queueIndex: index >= 0 ? index : 0,
        currentTrack: track,
        isPlaying: true,
        progress: 0,
      };
    }),

  play: () =>
    set((state) => ({
      isPlaying: !!state.currentTrack,
    })),

  pause: () => set(() => ({ isPlaying: false })),

  togglePlayPause: () =>
    set((state) => ({
      isPlaying: state.currentTrack ? !state.isPlaying : state.isPlaying,
    })),

  seek: (progress) =>
    set(() => ({
      progress: Math.min(Math.max(progress, 0), 1),
    })),

  next: () =>
    set((state) => {
      const nextIndex = getNextIndex(state);
      if (nextIndex === null) {
        // end of playback
        return {
          isPlaying: false,
          progress: 0,
        };
      }
      return {
        queueIndex: nextIndex,
        currentTrack: state.queue[nextIndex],
        isPlaying: true,
        progress: 0,
      };
    }),

  previous: () =>
    set((state) => {
      const prevIndex = getPreviousIndex(state);
      if (prevIndex === null) {
        return state;
      }
      return {
        queueIndex: prevIndex,
        currentTrack: state.queue[prevIndex],
        isPlaying: true,
        progress: 0,
      };
    }),

  toggleShuffle: () =>
    set((state) => ({
      shuffle: !state.shuffle,
    })),

  cycleRepeatMode: () =>
    set((state) => {
      const order: RepeatMode[] = ['off', 'context', 'track'];
      const currentIndex = order.indexOf(state.repeatMode);
      const next = order[(currentIndex + 1) % order.length];
      return { repeatMode: next };
    }),

  onTrackEnded: () => {
    const { next } = get();
    next();
  },
}));

