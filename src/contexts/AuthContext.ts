'use client'

import { createContext, useContext } from 'react';
import { User } from '@/types/user';

export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth can be used inside AuthProvider only');
  }
  return context;
}