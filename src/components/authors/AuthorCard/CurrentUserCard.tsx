'use client';

import { useAuthStore } from '@/lib/store/authStore';
import AuthorCard from './AuthorCard';

export default function CurrentUserCard() {
  const user = useAuthStore((state) => state.user);

  return (
    <>
      {user && <AuthorCard author={user} />}
    </>
  )
}