'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Container from '../Container/Container';
import css from './Footer.module.css';
import { SITE_LOGO_STR, SOCIALS, isAuthPage } from '@/consts/consts';

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();

  if (isAuthPage(pathname)) {
    return (
      <footer className={css.auth_footer}>
        <Container className={css.footer_container}>
          <p className={css.auth_copy}>&copy; {year} {SITE_LOGO_STR}</p>
        </Container>
      </footer>
    );
  }

  return (
    <footer className={css.footer}>
      <Container className={css.footer_container}>
        <div className={css.footer_top}>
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

          <ul className={css.socials}>
            {SOCIALS.map((item) => (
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
            <ul className={css.nav_list}>
              <li className={css.nav_item}>
                <Link className={`link ${css.nav_link}`} href="/">
                  Головна
                </Link>
              </li>
              <li className={css.nav_item}>
                <Link className={`link ${css.nav_link}`} href="/articles">
                  Статті
                </Link>
              </li>
              <li className={css.nav_item}>
                <Link className={`link ${css.nav_link}`} href="/authors">
                  {SITE_LOGO_STR}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className={css.footer_bottom}>
          <p className={css.copy}>&copy; {year} {SITE_LOGO_STR}. Усі права захищені.</p>
        </div>
      </Container>
    </footer>
  );
}