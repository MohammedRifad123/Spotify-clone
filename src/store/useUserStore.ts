import { create } from 'zustand';
import type { User } from '../features/auth/models';

export interface UserState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface UserActions {
  setUser: (user: User | null) => void;
  logout: () => void;
}

export type UserStore = UserState & UserActions;

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user) =>
    set(() => ({
      user,
      isAuthenticated: !!user,
    })),

  logout: () =>
    set(() => ({
      user: null,
      isAuthenticated: false,
    })),
}));

