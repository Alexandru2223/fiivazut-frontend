import { create } from 'zustand';
import type { UserState, AppUser } from '../types/user';

interface UserStore extends UserState {
  setAuthUser: (authUser: UserState['authUser']) => void;
  setAppUser: (appUser: AppUser | null) => void;
  setReady: (ready: boolean) => void;
  setLoading: (loading: boolean) => void;
  clearUser: () => void;
}

const initialState: UserState = {
  authUser: null,
  appUser: null,
  isReady: false,
  isLoading: false,
};

export const useUserStore = create<UserStore>((set) => ({
  ...initialState,
  
  setAuthUser: (authUser) => set({ authUser }),
  
  setAppUser: (appUser) => set({ appUser }),
  
  setReady: (isReady) => set({ isReady }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  clearUser: () => set(initialState),
}));

