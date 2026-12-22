'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Container from '../Container/Container';
import css from './Header.module.css';
import { SITE_LOGO_STR, AUTH_PAGES } from '@/consts/consts';

const isAuthPage = (pathname: string) => AUTH_PAGES.includes(pathname);

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <Container className={css.header_container}>
        <div className={css.logo_wrapper}>
          <Link className={css.logo_link} href="/" aria-label="Home">
            <svg
              className={css.logo_icon}
              width={84}
              height={36}
              aria-hidden="true"
            >
              <use href="/icons.svg#bookmark" />
            </svg>

            <div className={css.logo_text}>
              {SITE_LOGO_STR}
            </div>
          </Link>
        </div>

        {isAuthPage(pathname) ? null : <HeaderNavigation className='header_nav_wrapper' />}
      </Container>
    </header>
  );
}