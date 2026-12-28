'use client';

import { useEffect } from 'react';
import { User } from '@/types/user';
import { useAuthStore } from '@/lib/store/authStore';
import { getCurrentUser } from '@/lib/api/users';
import { refreshUserSession } from '@/lib/api/auth';

interface AuthProviderProps {
  children: React.ReactNode;
//  initialUser: User | null;
}

export default function AuthProvider({ children/*, initialUser*/ }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const isSessionValid = await refreshUserSession();

        if (!isSessionValid) {
          clearAuth();
          return;
        }

        const user = await getCurrentUser();
        setUser(user);
      } catch {
        clearAuth();
      }
    };

    checkAuth();
  }, [setUser, clearAuth]);

  return <>{children}</>;
}
