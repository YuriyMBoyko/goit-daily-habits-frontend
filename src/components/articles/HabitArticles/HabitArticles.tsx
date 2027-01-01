'use client';

import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import CardGrid from '@/components/common/CardGrid/CardGrid';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';
import Loader from '@/components/ui/Loader/Loader';
import { useCardGridConfig } from '@/components/common/CardGrid/useCardGridConfig';
import { useArticles } from '@/lib/hooks/useArticles';
import ArticleCard from '../ArticleCard/ArticleCard';
import styles from './HabitArticles.module.css';

const GRID_CONFIG = {
  mobile: { cols: 1, rows: 8 },
  tablet: { cols: 2, rows: 4 },
  desktop: { cols: 3, rows: 3 },
};

interface HabitArticlesProps {
  category?: string;
  className?: string;
}

export default function HabitArticles({
  category,
  className,
}: HabitArticlesProps) {
  const gridConfig = useCardGridConfig(GRID_CONFIG);
  const isGridReady = Boolean(gridConfig);
  const limit = gridConfig?.limit ?? 8;

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useArticles(limit, category, Boolean(gridConfig));
/*
  console.log('HabitArticles render:', { 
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
    ) || "Помилка завантаження статей"
    
    toast.error(errorMessage, { id: 'articles-grid-error' });
  }

  const articles = data?.pages.flatMap((page) => (Array.isArray(page?.articles) ? page.articles : [])) ?? [];

  return (
    <div className={styles.content_wrapper}>
      <CardGrid
        columns={{ mobile: 1, tablet: 2, desktop: 3 }}
        rowGap={{ mobile: 24 }}
        columnGap={{ mobile: 24, tablet: 24, desktop: 24 }}
      >
        {!isInitialLoading  &&
          articles.map((article) => <ArticleCard className={styles.item} key={article._id} article={article} />)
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
