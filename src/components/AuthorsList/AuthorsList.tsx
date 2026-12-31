'use client';

import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import CardGrid from '@/components/common/CardGrid/CardGrid';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';
import Loader from '@/components/ui/Loader/Loader';
import { useCardGridConfig } from '@/components/common/CardGrid/useCardGridConfig';
import { useUsers } from '@/lib/hooks/useUsers';
import AuthorCard from '@/components/common/AuthorCard/AuthorCard';
import styles from './AuthorsList.module.css';

const GRID_CONFIG = {
  mobile: { cols: 1, rows: 6 },
  tablet: { cols: 3, rows: 3 },
  desktop: { cols: 4, rows: 3 },
};

export default function AuthorsList() {
  const gridConfig = useCardGridConfig(GRID_CONFIG);
  const isGridReady = Boolean(gridConfig);
  const limit = gridConfig?.limit ?? 6;

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useUsers(limit, Boolean(gridConfig));

  console.log('AuthorsList render:', { 
    isGridReady, 
    limit, 
    pagesCount: data?.pages.length,
    isFetching: isLoading,
  });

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

  return (
    <div className={styles.content_wrapper}>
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
