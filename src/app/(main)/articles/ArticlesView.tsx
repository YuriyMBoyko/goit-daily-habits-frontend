'use client';

import { useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';
import CategoryFilter from '@/components/categories/CategoryFilter/CategoryFilter';
import styles from './ArticlesView.module.css';

interface ArticlesViewProps {
  className?: string;
}

export default function ArticlesView({
  className,
}: ArticlesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const handleSelect = (category: string) => {
    setSelectedCategory(category);
  }

  const handleLoadMore = () => {

  }

  const mergedClassName = [styles.articles_view, className].filter(Boolean).join(' ');

  return (
    <div className={mergedClassName}>
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelect={handleSelect}
      />
      <div>
        <p>Articles will be there</p>
      </div>
      {/* <HabitsArticles /> */}
      <LoadMoreButton
        className={styles.load_more_button}
        buttonStyle='primary'
        // isLoading={isInitialLoading || isFetchingNextPage}
        // hasMore={Boolean(hasNextPage)}
        // onClick={() => fetchNextPage()}
        isLoading={false}
        hasMore={true}
        onClick={() => handleLoadMore()}
        loader={<Loader size='large'/>}
      >
        Показати ще
      </LoadMoreButton>
    </div>
  );
}