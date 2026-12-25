'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/user';
import { AuthContext } from '@/contexts/AuthContext';
/*
import { useAuthStore } from '@/lib/store/authStore';
import { getCurrentUser } from '@/lib/api/users';
import { refreshUserSession } from '@/lib/api/auth';
*/
interface AuthProviderProps {
  children: React.ReactNode;
  initialUser: User | null;
}

export default function AuthProvider({ children, initialUser }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  const router = useRouter();
/*
  useEffect(() => {
    setUser(initialUser);
  }, [initialUser]);
*/
  const logout = async () => {
    try {
      setUser(null);
      router.push('/');
      router.refresh();
    } catch(error) {
      console.log('Error duaring logout: ', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );

/*
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore(
    (state) => state.clearAuth
  );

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
*/
}
