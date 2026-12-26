'use client';

import Link from 'next/link';
import Image from 'next/image';
import css from './HeaderNavigation.module.css';
import { SITE_LOGO_STR } from '@/consts/consts';
import { useAuth } from '@/contexts/AuthContext';
import { useMobileMenu } from '@/contexts/MobileMenuContext';

interface HeaderNavigationProps {
  variant?: 'nav_in_header' | 'nav_in_mobile';
}

export default function HeaderNavigation({ variant = 'nav_in_header'}: HeaderNavigationProps) {
  const { user, logout } = useAuth();
  const { isOpen } = useMobileMenu();

  return (
    <div className={`${css.nav_wrapper} ${css[variant]}`}>
      <nav className={css.nav}>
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
            <Link className={`link ${css.nav_link}`} href="/users">
              {SITE_LOGO_STR}
            </Link>
          </li>
          {user &&
            <li className={css.nav_item}>
              <Link className={`link ${css.nav_link}`} href="/profile">
                Мій профіль
              </Link>
            </li>
          }
        </ul>
      </nav>

      {user ? (
        <div className={css.buttons_wrapper}>
          <Link className={`button-primary-small ${css.button}`} href="/new-article">
            Опублікувати статтю
          </Link>
          <div className={css.user_profile}>
            <Link className={`link ${css.user_profile_link}`} href="/profile">
              <Image
                className={css.avatar}
                src={user?.avatarUrl ?? '/avatar-fallback.svg'}
                alt="User Avatar"
                width={32}
                height={32}
              />
              <span className={css.user_name}>{user?.name ?? "Ім'я"}</span>
            </Link>
            <span className={css.divider} aria-hidden="true"></span>
            <button
              type="button"
              className={`link ${css.logout_button}`}
              aria-label='Logout'
              onClick={() => logout()}
            >
              <svg width="24" height="24" aria-hidden="true">
                <use href='/icons.svg#logout' />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className={`${css.buttons_wrapper} ${isOpen ? css.buttons_wrapper_hidden : ''}`}>
          <Link className={`button-secondary-small ${css.button}`} href="/auth/login">
            Вхід
          </Link>
          <Link className={`button-primary-small ${css.button}`} href="/auth/register">
            Реєстрація
          </Link>
        </div>
      )}
    </div>
  );
}