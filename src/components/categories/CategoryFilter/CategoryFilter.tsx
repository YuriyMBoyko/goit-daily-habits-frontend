'use client'

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import Loader from '@/components/ui/Loader/Loader';
import { Category } from '@/types/category';
import { useCategories } from '@/lib/hooks/useCategories';
import styles from './CategoryFilter.module.css';

export const ALL_CATEGORIES_SLUG = '___all___';
export const ALL_CATEGORIES_NAME = 'Всі статті';

interface CategoryFilterProps {
  selectedCategory?: string;
  className?: string;
  onSelect: (slug: string) => void;
}

export default function CategoryFilter({
  selectedCategory = ALL_CATEGORIES_SLUG,
  className,
  onSelect,
}: CategoryFilterProps) {
//  const [selectedCategory, setSelectedCategory] = useState('');

  const {
    data,
    isLoading,
    isError,
    error
  } = useCategories();

  useEffect(() => {
    if (isError) {
      const errorMessage = (
        isAxiosError(error) 
        ? (error.response?.data?.message || error.response?.data?.error || error.message)
        : error.message
      ) || "Помилка завантаження категорій"
      
      toast.error(errorMessage, { id: 'categories-error' });
    }
  }, [isError, error]);

  const rawCategories = data?.categories ?? [];
  const categories: Category[] = [
    { _id: 'all', name: ALL_CATEGORIES_NAME, slug: ALL_CATEGORIES_SLUG },
    ...rawCategories,
  ];

  const activeSlug = ((selectedCategory ?? '') === '') ? ALL_CATEGORIES_SLUG : selectedCategory;

  console.log(`activeSlug is '${activeSlug}'`);

  const mergedClassName = [styles.category_filter, className].filter(Boolean).join(' ');

  return (
    <div className={mergedClassName}>
      {(isLoading || isError) ? (
        <Loader size='medium' variant={isError ? 'error' : undefined}></Loader>
      ) : (
        <ul className={styles.list}>
          {categories.map((item) => (
            <li 
              key={item._id}
              className={styles.list_item}
              >
              <button 
                type='button'
                className={[styles.button, activeSlug === item.slug && styles.is_active].filter(Boolean).join(' ')}
                onClick ={() => onSelect((item.slug !== ALL_CATEGORIES_SLUG) ? item.slug : '')}
                aria-pressed={selectedCategory === item.slug}
              >
                {item.name}
              </button>
            </li>
          
          ))}
        </ul>
      )}
    </div>
  );
}