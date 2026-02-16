import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const ADMIN_EMAIL = 'admin@gmail.com';
export const ADMIN_PASSWORD = 'password';

type AuthState = {
  isReady: boolean;
  isAuthenticated: boolean;
  markReady: () => void;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isReady: false,
      isAuthenticated: false,
      markReady: () => set({ isReady: true }),
      signIn: async (email: string, password: string) => {
        const ok = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
        if (!ok) {
          set({ isAuthenticated: false });
          return false;
        }

        set({ isAuthenticated: true });
        return true;
      },
      signOut: async () => {
        set({ isAuthenticated: false });
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ isAuthenticated: state.isAuthenticated }),
      onRehydrateStorage: () => (state) => {
        state?.markReady();
      },
    },
  ),
);
