'use client';

import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import CardGrid from '@/components/common/CardGrid/CardGrid';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';
import Loader from '@/components/ui/Loader/Loader';
import { useGridConfig, ResponsiveGridProps } from '@/lib/hooks/useGridConfig';
import { useUsers } from '@/lib/hooks/useUsers';
import AuthorCard from '../AuthorCard/AuthorCard';
import styles from './AuthorList.module.css';

const GRID_CONFIG = {
  mobile: { cols: 1, rows: 6 },
  tablet: { cols: 3, rows: 3 },
  desktop: { cols: 4, rows: 3 },
};

interface AuthorListProps {
  className?: string;
  gridConfig?: ResponsiveGridProps;
}

export default function AuthorList({
  className,
  gridConfig = GRID_CONFIG,
}: AuthorListProps) {
  const currentGridConfig = useGridConfig(gridConfig);
  const isGridReady = Boolean(currentGridConfig);
  const limit = currentGridConfig?.limit ?? 6;

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useUsers(limit, Boolean(currentGridConfig));
/*
  console.log('AuthorList render:', { 
    isGridReady, 
    limit, 
    pagesCount: data?.pages.length,
    isFetching: isLoading,
  });
*/
  const isInitialLoading = !isGridReady || isLoading;

  if (isError) {
    const errorMessage = (
      isAxiosError(error) 
      ? (error.response?.data?.message || error.response?.data?.error || error.message)
      : error.message
    ) || "Помилка завантаження користувачів"
    
    toast.error(errorMessage, { id: 'users-grid-error' });
  }

  const users = data?.pages.flatMap((page) => (Array.isArray(page?.users) ? page.users : [])) ?? [];
  const mergedClassName = [styles.content_wrapper, className].filter(Boolean).join(' ');

  return (
    <div className={mergedClassName}>
      <CardGrid
        columns={{ mobile: 1, tablet: 3, desktop: 4 }}
        rowGap={{ mobile: 24 }}
        columnGap={{ mobile: 24, tablet: 24, desktop: 24 }}
      >
        {!isInitialLoading  &&
          users.map((user) => <AuthorCard className={styles.item} key={user._id} author={user} />)
        }
      </CardGrid>

      <LoadMoreButton
        className={styles.load_more_button}
        buttonStyle='primary'
        isLoading={isInitialLoading || isFetchingNextPage}
        hasMore={Boolean(hasNextPage)}
        onClick={() => fetchNextPage()}
        loader={<Loader size='large'/>}
      />
    </div>
  );
}
