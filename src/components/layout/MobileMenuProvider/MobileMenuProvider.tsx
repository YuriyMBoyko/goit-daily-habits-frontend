'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MobileMenuContext } from '@/contexts/MobileMenuContext';

interface MobileMenuProviderProps {
  children: React.ReactNode;
}

export default function MobileMenuProvider({ children }: MobileMenuProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Якщо маршрут змінився — одразу закриваємо меню до малювання DOM
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const openMenu = () => setIsOpen(true);
  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <MobileMenuContext.Provider value={{ isOpen, openMenu, closeMenu, toggleMenu, headerHeight, setHeaderHeight }}>
      {children}
    </MobileMenuContext.Provider>
  );
}
