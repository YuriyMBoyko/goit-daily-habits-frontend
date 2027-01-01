'use client';

import { useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import CategoryFilter from '@/components/categories/CategoryFilter/CategoryFilter';
import HabitArticles from '@/components/articles/HabitArticles/HabitArticles';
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
      <HabitArticles category={selectedCategory} />
    </div>
  );
}