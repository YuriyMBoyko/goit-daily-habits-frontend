'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import Container from '@/components/layout/Container/Container';
import {
  getUserProfile,
  removeSavedArticle,
  saveArticle,
} from '@/lib/api/users';
import { useAuth } from '@/contexts/AuthContext';
import type { Article } from '@/types/article';
import type { User } from '@/types/user';
import css from './AuthorPageClient.module.css';

const ARTICLES_PER_PAGE = 6;

type AuthorPageClientProps = {
  authorId: string;
};

type CategoryLike =
  | string
  | { _id?: string; name?: string; category?: string }
  | null
  | undefined;

type OwnerLike =
  | string
  | { _id?: string; name?: string; avatarUrl?: string | null }
  | null
  | undefined;

function getCategoryLabel(category: CategoryLike): string {
  if (!category) return '';
  if (typeof category === 'string') return category;
  return category.name ?? category.category ?? '';
}

function getOwnerName(owner: OwnerLike, fallbackName: string): string {
  if (!owner || typeof owner === 'string') return fallbackName;
  return owner.name || fallbackName;
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const day = String(parsed.getDate()).padStart(2, '0');
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const year = parsed.getFullYear();
  return `${day}.${month}.${year}`;
}

function extractSavedIds(user: User | null): Set<string> {
  if (!user?.savedArticles) return new Set();
  return new Set(
    user.savedArticles
      .map((item) => (typeof item === 'string' ? item : item?._id))
      .filter((id): id is string => Boolean(id)),
  );
}

export default function AuthorPageClient({ authorId }: AuthorPageClientProps) {
  const { user: currentUser } = useAuth();

  const [author, setAuthor] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [savedOverrides, setSavedOverrides] = useState<Record<string, boolean>>(
    {},
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  const baseSavedIds = extractSavedIds(currentUser);
  const isArticleSaved = (articleId: string) =>
    savedOverrides[articleId] ?? baseSavedIds.has(articleId);

  useEffect(() => {
    let isCancelled = false;

    async function loadAuthorProfile() {
      setIsLoading(true);
      setErrorMessage(null);
      setAvatarFailed(false);
      setPage(1);

      try {
        const data = await getUserProfile(authorId, {
          page: 1,
          perPage: ARTICLES_PER_PAGE,
        });

        if (isCancelled) return;

        const fetchedArticles = Array.isArray(data.articles)
          ? data.articles
          : [];
        const pagination = data.pagination;

        setAuthor(data.user ?? null);
        setArticles(fetchedArticles);
        setTotalItems(
          pagination?.totalItems ?? data.totalItems ?? fetchedArticles.length,
        );
        setTotalPages(pagination?.totalPages ?? data.totalPages ?? 1);
      } catch {
        if (isCancelled) return;
        const msg = 'Не вдалося завантажити профіль автора. Спробуйте пізніше.';
        setErrorMessage(msg);
        toast.error(msg);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadAuthorProfile();

    return () => {
      isCancelled = true;
    };
  }, [authorId]);

  const handleLoadMore = async () => {
    if (isLoadingMore || page >= totalPages) return;

    const nextPage = page + 1;
    setIsLoadingMore(true);

    try {
      const data = await getUserProfile(authorId, {
        page: nextPage,
        perPage: ARTICLES_PER_PAGE,
      });

      const nextArticles = Array.isArray(data.articles) ? data.articles : [];
      const pagination = data.pagination;

      setArticles((prev) => {
        const existingIds = new Set(prev.map((item) => item._id));
        const uniqueNext = nextArticles.filter(
          (item) => !existingIds.has(item._id),
        );
        return [...prev, ...uniqueNext];
      });
      setPage(nextPage);
      if (pagination?.totalPages !== undefined) {
        setTotalPages(pagination.totalPages);
      } else if (data.totalPages !== undefined) {
        setTotalPages(data.totalPages);
      }
    } catch {
      toast.error('Не вдалося завантажити додаткові статті.');
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleToggleSave = async (articleId: string) => {
    if (!currentUser) {
      toast.error(
        'Щоб зберегти статтю, будь ласка, увійдіть або зареєструйтесь.',
      );
      return;
    }

    if (savingId) return;
    setSavingId(articleId);

    const isCurrentlySaved = isArticleSaved(articleId);

    try {
      if (isCurrentlySaved) {
        await removeSavedArticle(articleId);
        setSavedOverrides((prev) => ({ ...prev, [articleId]: false }));
        toast.success('Статтю видалено зі збережених');
      } else {
        await saveArticle(articleId);
        setSavedOverrides((prev) => ({ ...prev, [articleId]: true }));
        toast.success('Статтю додано до збережених');
      }
    } catch {
      toast.error('Не вдалося оновити збережені статті. Спробуйте ще раз.');
    } finally {
      setSavingId(null);
    }
  };

  if (isLoading) {
    return (
      <Container className={css.page}>
        <div
          className={css.loaderWrapper}
          role="status"
          aria-live="polite"
          aria-label="Завантаження профілю автора"
        >
          <span className={css.spinner} />
          <span className={css.loaderText}>Завантаження...</span>
        </div>
      </Container>
    );
  }

  if (errorMessage || !author) {
    return (
      <Container className={css.page}>
        <div className={css.emptyCard}>
          <p className={css.emptyText}>
            {errorMessage ?? 'Автора не знайдено.'}
          </p>
          <Link href="/articles" className={`button-primary ${css.emptyAction}`}>
            До статей
          </Link>
        </div>
      </Container>
    );
  }

  const avatarSrc =
    !avatarFailed && author.avatarUrl
      ? author.avatarUrl
      : '/avatar-fallback.svg';
  const publishedCount = author.articlesAmount ?? totalItems;
  const hasMore = page < totalPages;

  return (
    <Container className={css.page}>
      <section className={css.authorInfo} aria-label="Інформація про автора">
        <div className={css.avatarWrapper}>
          <Image
            src={avatarSrc}
            alt={author.name}
            width={112}
            height={112}
            unoptimized
            className={css.avatar}
            onError={() => setAvatarFailed(true)}
          />
        </div>

        <div className={css.authorMeta}>
          <h1 className={css.authorName}>{author.name}</h1>
          <p className={css.articlesCount}>
            Опубліковані статті: {publishedCount}
          </p>
        </div>
      </section>

      <section className={css.articlesSection} aria-labelledby="author-articles-title">
        <h2 id="author-articles-title" className={css.sectionTitle}>
          Статті
        </h2>

        {articles.length === 0 ? (
          <div className={css.emptyCard}>
            <p className={css.emptyText}>
              Цей автор ще не опублікував жодної статті
            </p>
            <Link
              href="/articles"
              className={`button-primary ${css.emptyAction}`}
            >
              До статей
            </Link>
          </div>
        ) : (
          <>
            <ul className={css.articlesGrid}>
              {articles.map((article) => {
                const categoryLabel = getCategoryLabel(
                  article.category as CategoryLike,
                );
                const ownerName = getOwnerName(
                  article.ownerId as OwnerLike,
                  author.name,
                );
                const isSaved = isArticleSaved(article._id);
                const isSavingThis = savingId === article._id;

                return (
                  <li key={article._id} className={css.card}>
                    <div className={css.cardImageWrap}>
                      <Image
                        src={article.img || '/avatar-fallback.svg'}
                        alt={article.title}
                        width={420}
                        height={280}
                        unoptimized
                        className={css.cardImage}
                      />
                    </div>

                    <div className={css.cardContent}>
                      {categoryLabel && (
                        <span className={css.cardCategory}>{categoryLabel}</span>
                      )}

                      <h3 className={css.cardTitle}>{article.title}</h3>
                      <p className={css.cardExcerpt}>{article.article}</p>

                      <div className={css.cardFooter}>
                        <div className={css.cardAuthorRow}>
                          <Image
                            src={avatarSrc}
                            alt={ownerName}
                            width={40}
                            height={40}
                            unoptimized
                            className={css.cardAuthorAvatar}
                          />
                          <div className={css.cardAuthorDetails}>
                            <span className={css.cardAuthorName}>
                              {ownerName}
                            </span>
                            <div className={css.cardMetaRow}>
                              <span>{formatDate(article.date)}</span>
                              <span aria-hidden="true">•</span>
                              <span className={css.cardRate}>
                                {article.rate ?? 0}
                                <svg width="16" height="16" aria-hidden="true">
                                  <use href="/icons.svg#bookmark" />
                                </svg>
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className={css.cardActions}>
                          <Link
                            href={`/articles/${article._id}`}
                            className={`button-secondary ${css.cardReadBtn}`}
                          >
                            Переглянути статтю
                          </Link>

                          <button
                            type="button"
                            className={
                              isSaved
                                ? `button-primary-icon ${css.saveBtn}`
                                : `button-secondary-icon ${css.saveBtn}`
                            }
                            onClick={() => handleToggleSave(article._id)}
                            disabled={isSavingThis}
                            aria-label={
                              isSaved
                                ? 'Видалити зі збережених'
                                : 'Зберегти статтю'
                            }
                            aria-pressed={isSaved}
                          >
                            <svg width="24" height="24" aria-hidden="true">
                              <use href="/icons.svg#bookmark" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {hasMore && (
              <div className={css.paginationWrap}>
                <button
                  type="button"
                  className={`button-primary ${css.loadMoreBtn}`}
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                >
                  {isLoadingMore ? (
                    <>
                      <span className={css.btnSpinner} aria-hidden="true" />
                      Завантаження...
                    </>
                  ) : (
                    'Показати ще'
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </Container>
  );
}
