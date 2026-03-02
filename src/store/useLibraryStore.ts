import { create } from 'zustand';
import type { Track } from '../features/player/models';

export interface Playlist {
  id: string;
  name: string;
  trackIds: string[];
}

export interface LibraryState {
  likedTrackIds: string[];
  playlists: Playlist[];
}

export interface LibraryActions {
  toggleLikeTrack: (trackId: string) => void;
  isTrackLiked: (trackId: string) => boolean;
  createPlaylist: (name: string) => string;
  addTrackToPlaylist: (playlistId: string, trackId: string) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;
}

export type LibraryStore = LibraryState & LibraryActions;

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  likedTrackIds: [],
  playlists: [],

  toggleLikeTrack: (trackId) =>
    set((state) => {
      const isLiked = state.likedTrackIds.includes(trackId);
      return {
        likedTrackIds: isLiked
          ? state.likedTrackIds.filter((id) => id !== trackId)
          : [...state.likedTrackIds, trackId],
      };
    }),

  isTrackLiked: (trackId) => get().likedTrackIds.includes(trackId),

  createPlaylist: (name) => {
    const id = `pl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    set((state) => ({
      playlists: [...state.playlists, { id, name, trackIds: [] }],
    }));
    return id;
  },

  addTrackToPlaylist: (playlistId, trackId) =>
    set((state) => ({
      playlists: state.playlists.map((pl) =>
        pl.id === playlistId && !pl.trackIds.includes(trackId)
          ? { ...pl, trackIds: [...pl.trackIds, trackId] }
          : pl,
      ),
    })),

  removeTrackFromPlaylist: (playlistId, trackId) =>
    set((state) => ({
      playlists: state.playlists.map((pl) =>
        pl.id === playlistId ? { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) } : pl,
      ),
    })),
}));

