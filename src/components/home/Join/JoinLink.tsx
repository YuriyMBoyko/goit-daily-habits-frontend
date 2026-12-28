'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store/authStore';
import css from './Join.module.css';

const label = 'Розпочати сьогодні';
const className = `button-primary ${css.cta}`;

export default function JoinLink() {
  const isAuthenticated = useAuthStore((state) =>
    // AuthProvider replaces the initial snapshot via setUser or clearAuth.
    state === useAuthStore.getInitialState() ? null : state.isAuthenticated
  );

  if (isAuthenticated === null) {
    return (
      <button type="button" className={className} disabled>
        {label}
      </button>
    );
  }

  return (
    <Link className={className} href={isAuthenticated ? '/profile' : '/register'}>
      {label}
    </Link>
  );
}
