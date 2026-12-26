'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Container from '../Container/Container';
import { SITE_LOGO_STR, isAuthPage } from '@/consts/consts';
import HeaderNavigation from '../HeaderNavigation/HeaderNavigation';
import { useMobileMenu } from '@/contexts/MobileMenuContext';
import css from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const isAuthHeader = isAuthPage(pathname);
  const { isOpen, toggleMenu, setHeaderHeight } = useMobileMenu();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = entry.borderBoxSize?.[0]?.blockSize ?? headerEl.offsetHeight;
        setHeaderHeight(height);
      }
    });

    observer.observe(headerEl);
    return () => observer.disconnect();
  }, [setHeaderHeight]);

  return (
    <header className={`${css.header} ref=${headerRef} ${isAuthHeader ? css.auth_header : ''}`}>
      <Container className={css.header_container}>
        <div className={css.logo_wrapper}>
          <Link className={css.logo_link} href="/" aria-label="Home">
            <Image
              className={css.logo_icon}
              src="/daily-habits-logo.svg"
              alt={`${SITE_LOGO_STR} logo`}
              width={24}
              height={24}
            />

            <div className={css.logo_text}>
              {SITE_LOGO_STR}
            </div>
          </Link>
        </div>

        {!isAuthHeader && 
          <div className={css.navigation_wrapper}>
            <HeaderNavigation variant='nav_in_header'/>

            <button
              type="button"
              className={`${css.menu_button} button-secondary-icon-small` }
              aria-expanded={isOpen}
              aria-controls="header-nav"
              aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
              onClick={() => toggleMenu()}
            >
              <svg width="24" height="24" aria-hidden="true">
                <use href={isOpen ? '/icons.svg#close' : '/icons.svg#menu'} />
              </svg>
            </button>
          </div>
        }
      </Container>
    </header>
  );
}