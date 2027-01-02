'use client';

import { useGridConfig } from '@/lib/hooks/useGridConfig';
import { useUser } from '@/lib/hooks/useUser';
import Loader from '@/components/ui/Loader/Loader';
import AuthorInfo from '@/components/authors/AuthorInfo/AuthorInfo';
import PageTitle from '@/components/common/PageTitle/PageTitle';
import CardGrid from '@/components/common/CardGrid/CardGrid';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';
import MessageNoStories from '@/components/articles/MessageNoStories/MessageNoStories';
import styles from './AuthorPageView.module.css';

const GRID_CONFIG = {
  mobile: { cols: 3, rows: 2 },
  tablet: { cols: 2, rows: 4 },
  desktop: { cols: 1, rows: 6 },
};

interface AuthorPageViewProps {
  className?: string;
  authorId: string;
}

export default function AuthorPageView({
  className,
  authorId,
}: AuthorPageViewProps) {
  const gridConfig = useGridConfig(GRID_CONFIG);
  const perPage = gridConfig?.limit ?? 12;

  const {
    data,
    isLoading,
    isPlaceholderData,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useUser(authorId, perPage, Boolean(gridConfig));

  const author = data?.pages[0];
  const totalArticles = data?.pages[0]?.totalArticles ?? 0;

  const articles = data?.pages.flatMap((page) => page.articles) ?? [];

  const isHeaderLoading = !author && isLoading;
  const isArticlesLoading = isLoading || isPlaceholderData;

  const mergedClassName = [styles.author_view, className].filter(Boolean).join(' ');

  if (data?.pages[0]) {
    console.log('Реальна відповідь сервера:', data.pages[0]);
  }

  const articlesHref = `/articles`;

  return (
    <div className={mergedClassName}>
      {(isHeaderLoading || isError) &&
        <Loader size='medium' variant={isError ? 'error' : undefined} />}  
      {!isHeaderLoading && author && (
        <AuthorInfo author={author} />
      )}

      <div className={styles.content}>
        <PageTitle className={styles.title}>
          Статті
        </PageTitle>

        {isArticlesLoading || isError ? (
          <Loader size="large" variant={isError ? 'error' : undefined} />
        ) : (
          <>
            {(articles?.length === 0) ? (
              <MessageNoStories
                text={'Цей користувач ще не публікував статей'}
                buttonText={'Назад до статей'}
                href={articlesHref}
              />
            ) : (
              <>
                <CardGrid 
                  columns={{ mobile: 1, tablet: 2, desktop: 3 }}
                  gap={{ mobile: 24 }}
                >
                  {articles.map((article) => (
                    <ArticleCard className={styles.item} key={article._id} article={article} />
                  ))}
                </CardGrid>

                <div className={styles.button_wrapper}>
                  <LoadMoreButton
                    className={styles.load_more_button}
                    buttonStyle='primary'
                    isLoading={isArticlesLoading || isFetchingNextPage}
                    hasMore={Boolean(hasNextPage)}
                    onClick={() => fetchNextPage()}
                    loader={<Loader size='large'/>}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}