import { PropsWithChildren, useEffect } from 'react';

import { useAuthStore } from '../store/authStore';

type AuthContextValue = {
  isReady: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

export function AuthProvider({ children }: PropsWithChildren) {
  const isReady = useAuthStore((state) => state.isReady);
  const markReady = useAuthStore((state) => state.markReady);

  useEffect(() => {
    if (!isReady) {
      markReady();
    }
  }, [isReady, markReady]);

  return children;
}

export function useAuth(): AuthContextValue {
  const isReady = useAuthStore((state) => state.isReady);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const signIn = useAuthStore((state) => state.signIn);
  const signOut = useAuthStore((state) => state.signOut);

  return {
    isReady,
    isAuthenticated,
    signIn,
    signOut,
  };
}
