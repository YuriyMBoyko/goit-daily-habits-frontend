'use client';

import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import Loader from '@/components/ui/Loader/Loader';
import { useArticles } from '@/lib/hooks/useArticles';
import ArticleCard from '@/components/articles/ArticlesCard/ArticlesCard';
import Button from '@/components/ui/Button/Button';
import styles from './Popular.module.css';

const ARTICLES_PER_PAGE_MAX = 4;
const ARTICLES_PER_PAGE_MIN = 3;

export default function Popular() {
  const { data, isPending, isError, error } = useArticles(ARTICLES_PER_PAGE_MAX)

  if (isError) {
    const errorMessage = (
      isAxiosError(error) 
      ? (error.response?.data?.message || error.response?.data?.error || error.message)
      : error.message
    ) || "Помилка завантаження статей"
    
    toast.error(errorMessage, { id: 'articles-error' });
  }

  const articles = data?.pages.flatMap((page) => (Array.isArray(page?.articles) ? page.articles : [])) ?? [];

  const visibleArticles = articles.slice(0, ARTICLES_PER_PAGE_MAX);

  return (
    <Section className={styles.section} id="articles">
      <Container className={styles.container}>
        <div className={styles.content_wrapper}>
          <h2 className={styles.title}>Популярні статті</h2>

          {(isPending || isError) ? (
            <Loader size='large' variant={isError ? 'error' : undefined}></Loader>
          ) : (
            <ul className={styles.list}>
              {visibleArticles.map((article, index) => (
                <li key={article._id} className={styles.list_item} data-hidden={index >= ARTICLES_PER_PAGE_MIN ? 'true' : undefined}>
                  <ArticleCard article={article} className={styles.article_card} />
                </li>
              ))}
            </ul>
          )}

          <div className={styles.all_btn_wrapper}>
            <Button
              buttonStyle='primary'
              href='/articles'
              className={styles.all_btn}
            >
              Переглянути всі
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}