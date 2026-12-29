'use client';

import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import ArticlesCard from '@/components/common/ArticlesCard/ArticlesCard';
import { LoadMoreButton } from '@/components/layout/LoadMoreButton/LoadMoreButton';
import type { Article } from '@/types/article';
import css from './HabbitsArticles.module.css';

interface HabbitsArticlesProps {
  articles: Article[];
  hasMore?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => void | Promise<void>;
  savedIds?: string[];
  savingId?: string | null;
  onToggleSave?: (articleId: string) => void;
}

export default function HabbitsArticles({
  articles,
  hasMore = false,
  isLoading = false,
  onLoadMore,
  savedIds = [],
  savingId = null,
  onToggleSave,
}: HabbitsArticlesProps) {
  const firstNewIndex = useRef<number | null>(null);
  const firstNewItem = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const index = firstNewIndex.current;
    if (index === null || articles.length <= index) return;

    firstNewItem.current?.scrollIntoView({ behavior: 'smooth' });
    firstNewIndex.current = null;
  }, [articles.length]);

  const handleLoadMore = async () => {
    firstNewIndex.current = articles.length;

    try {
      await onLoadMore?.();
    } catch (error) {
      firstNewIndex.current = null;
      toast.error(
        error instanceof Error ? error.message : 'Не вдалося завантажити статті',
      );
    }
  };

  if (articles.length === 0) {
    return <p className={css.emptyMessage}>Статей не знайдено</p>;
  }

  return (
    <>
      <ul className={css.list}>
        {articles.map((article, index) => (
          <li
            key={article._id}
            ref={index === firstNewIndex.current ? firstNewItem : undefined}
          >
            <ArticlesCard
              article={article}
              isSaved={savedIds.includes(article._id)}
              isSaving={savingId === article._id}
              onToggleSave={onToggleSave}
            />
          </li>
        ))}
      </ul>

      <LoadMoreButton
        onClick={handleLoadMore}
        isLoading={isLoading}
        hasMore={hasMore && Boolean(onLoadMore)}
      />
    </>
  );
}