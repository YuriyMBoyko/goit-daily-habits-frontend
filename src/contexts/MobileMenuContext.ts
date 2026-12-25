'use client'

import { createContext, useContext } from 'react';

export interface MobileMenuContextType {
  isOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  headerHeight: number;
  setHeaderHeight: (height: number) => void;
};

export const MobileMenuContext = createContext<MobileMenuContextType | undefined>(undefined);

export function useMobileMenu() {
  const context = useContext(MobileMenuContext);
  if (!context) {
    throw new Error('useMobileMenu can be used inside MobileMenuProvider only');
  }
  return context;
};