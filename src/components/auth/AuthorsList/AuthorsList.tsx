'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
// components/AuthorCard/AuthorCard.tsx
import { AuthorCard } from '@/components/AuthorCard/AuthorCard';
// components/layout/LoadMoreButton/LoadMoreButton
import { LoadMoreButton } from '@/components/layout/LoadMoreButton/LoadMoreButton';
import { getAllUsers } from '@/lib/api/users';
import css from './AuthorsList.module.css';

const getPerPage = () => {
  if (window.matchMedia('(min-width: 1440px)').matches) return 16;
  if (window.matchMedia('(min-width: 768px)').matches) return 9;
  return 6;
};

const subscribe = (callback: () => void) => {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
};

export default function AuthorsList() {
  const perPage = useSyncExternalStore(subscribe, getPerPage, () => 0);

  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['authors', perPage],
    queryFn: ({ pageParam }) => getAllUsers({ page: pageParam, perPage }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    enabled: perPage > 0,
  });

  useEffect(() => {
    if (isError) toast.error('Не вдалося завантажити авторів');
  }, [isError]);

  if (isPending) return <p className={css.status}>Завантаження...</p>;

  const authors = data?.pages.flatMap((page) => page.users) ?? [];

  return (
    <>
      <ul className={css.list}>
        {authors.map((author) => (
          <li key={author._id} className={css.item}>
            <AuthorCard author={author} />
          </li>
        ))}
      </ul>

      <LoadMoreButton
        onClick={async () => {
          await fetchNextPage();
        }}
        isLoading={isFetchingNextPage}
        hasMore={hasNextPage}
      />
    </>
  );
}