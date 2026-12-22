'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Container from '../Container/Container';
import css from './Footer.module.css';
import { SITE_LOGO_STR, AUTH_PAGES } from '@/consts/consts';

const socials = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/',
  },
];

const isAuthPage = (pathname: string) => AUTH_PAGES.includes(pathname);

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();

  if (isAuthPage(pathname)) {
    return (
      <footer className={css.auth_footer}>
        <p className={css.auth_copy}>&copy; {year} {SITE_LOGO_STR}</p>
      </footer>
    );
  }

  return (
    <footer className={css.footer}>
      <Container className={css.footer_container}>
        <div className={css.footer_top}>
          <div className={css.logo_wrapper}>
            <Link className={css.logo_link} href="/" aria-label="Home">
              <svg
                className={css.logo_icon}
                width={24}
                height={24}
                aria-hidden="true"
              >
                <use href="/icons.svg#bookmark" />
              </svg>

              <div className={css.logo_text}>
                {SITE_LOGO_STR}
              </div>
            </Link>
          </div>

          <ul className={css.socials}>
            {socials.map((item) => (
              <li key={item.id}>
                <a
                  className={`link-icon ${css.socials_item}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  <svg width="24" height="24" aria-hidden="true">
                    <use href={`/icons.svg#${item.id}`} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <nav className={css.nav} aria-label="Навігація у підвалі">
            <Link href="/" className="link">Головна</Link>
            <Link href="/articles" className="link">Статті</Link>
            <Link href="/users" className="link">{SITE_LOGO_STR}</Link>
          </nav>
        </div>

        <div className={css.footer_bottom}>
          <p className={css.copy}>&copy; {year} {SITE_LOGO_STR}. Усі права захищені.</p>
        </div>
      </Container>
    </footer>
  );
}