'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import Container from '@/components/layout/Container/Container';
import { getArticles } from '@/lib/api/articles';
import { getCategories } from '@/lib/api/categories';
import { removeSavedArticle, saveArticle } from '@/lib/api/users';
import { useAuth } from '@/contexts/AuthContext';
import type { Article } from '@/types/article';
import type { Category } from '@/types/category';
import type { User } from '@/types/user';
import css from './ArticlesPageClient.module.css';

const DESKTOP_MEDIA_QUERY = '(min-width: 1440px)';
const DESKTOP_PER_PAGE = 9;
const MOBILE_TABLET_PER_PAGE = 8;

type CategoryRecord = Category & {
  name?: string;
  slug?: string;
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

function subscribeToDesktopQuery(callback: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getDesktopServerSnapshot(): boolean | null {
  return null;
}

function getCategoryTitle(cat: CategoryRecord): string {
  return cat.name ?? cat.category ?? '';
}

function resolveArticleCategory(
  category: CategoryLike,
  categoriesMap: Map<string, string>,
): string {
  if (!category) return '';
  if (typeof category === 'string') {
    return categoriesMap.get(category) ?? '';
  }
  return (
    category.name ??
    category.category ??
    (category._id ? categoriesMap.get(category._id) ?? '' : '')
  );
}

function resolveOwnerInfo(owner: OwnerLike): {
  id: string | null;
  name: string;
  avatarUrl: string;
} {
  if (!owner) {
    return { id: null, name: 'Автор', avatarUrl: '/avatar-fallback.svg' };
  }
  if (typeof owner === 'string') {
    return { id: owner, name: 'Автор', avatarUrl: '/avatar-fallback.svg' };
  }
  return {
    id: owner._id ?? null,
    name: owner.name || 'Автор',
    avatarUrl: owner.avatarUrl || '/avatar-fallback.svg',
  };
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

export default function ArticlesPageClient() {
  const { user: currentUser } = useAuth();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );
  const perPage =
    isDesktop === null
      ? null
      : isDesktop
        ? DESKTOP_PER_PAGE
        : MOBILE_TABLET_PER_PAGE;

  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [savedOverrides, setSavedOverrides] = useState<Record<string, boolean>>(
    {},
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  const baseSavedIds = extractSavedIds(currentUser);
  const isArticleSaved = (articleId: string) =>
    savedOverrides[articleId] ?? baseSavedIds.has(articleId);

  const categoriesMap = new Map<string, string>();
  for (const cat of categories) {
    categoriesMap.set(cat._id, getCategoryTitle(cat));
  }

  useEffect(() => {
    let isCancelled = false;

    async function loadCategories() {
      try {
        const data = await getCategories();
        if (isCancelled) return;
        const list = Array.isArray(data?.categories)
          ? (data.categories as CategoryRecord[])
          : Array.isArray(data)
            ? (data as CategoryRecord[])
            : [];
        setCategories(list);
      } catch {
        if (!isCancelled) {
          toast.error('Не вдалося завантажити категорії.');
        }
      }
    }

    loadCategories();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (perPage === null) return;
    let isCancelled = false;

    async function loadFirstPage() {
      setIsLoading(true);
      setPage(1);

      try {
        const params: { page: number; perPage: number; category?: string } = {
          page: 1,
          perPage: perPage as number,
        };
        if (selectedCategory) {
          params.category = selectedCategory;
        }

        const data = await getArticles(params);
        if (isCancelled) return;

        const list = Array.isArray(data.articles) ? data.articles : [];
        setArticles(list);
        setTotalPages(data.totalPages ?? 1);
      } catch {
        if (!isCancelled) {
          setArticles([]);
          setTotalPages(0);
          toast.error('Не вдалося завантажити статті. Спробуйте пізніше.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadFirstPage();

    return () => {
      isCancelled = true;
    };
  }, [selectedCategory, perPage]);

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === selectedCategory) return;
    setSelectedCategory(categoryId);
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || perPage === null || page >= totalPages) return;

    const nextPage = page + 1;
    setIsLoadingMore(true);

    try {
      const params: { page: number; perPage: number; category?: string } = {
        page: nextPage,
        perPage,
      };
      if (selectedCategory) {
        params.category = selectedCategory;
      }

      const data = await getArticles(params);
      const nextArticles = Array.isArray(data.articles) ? data.articles : [];

      setArticles((prev) => {
        const existingIds = new Set(prev.map((item) => item._id));
        const uniqueNext = nextArticles.filter(
          (item) => !existingIds.has(item._id),
        );
        return [...prev, ...uniqueNext];
      });
      setPage(nextPage);
      if (data.totalPages !== undefined) {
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

  const hasMore = page < totalPages;

  return (
    <Container className={css.page}>
      <h1 className={css.pageTitle}>Статті</h1>

      <div
        className={css.categoriesBar}
        role="tablist"
        aria-label="Категорії статей"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === ''}
          className={`${css.categoryTab} ${
            selectedCategory === '' ? css.categoryTabActive : ''
          }`}
          onClick={() => handleCategoryChange('')}
        >
          Всі статті
        </button>

        {categories.map((cat) => {
          const title = getCategoryTitle(cat);
          const isActive = selectedCategory === cat._id;

          return (
            <button
              key={cat._id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${css.categoryTab} ${
                isActive ? css.categoryTabActive : ''
              }`}
              onClick={() => handleCategoryChange(cat._id)}
            >
              {title}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div
          className={css.loaderWrapper}
          role="status"
          aria-live="polite"
          aria-label="Завантаження статей"
        >
          <span className={css.spinner} />
          <span className={css.loaderText}>Завантаження...</span>
        </div>
      ) : articles.length === 0 ? (
        <div className={css.emptyCard}>
          <p className={css.emptyText}>
            У цій категорії поки що немає статей.
          </p>
          {selectedCategory ? (
            <button
              type="button"
              className={`button-primary ${css.emptyAction}`}
              onClick={() => handleCategoryChange('')}
            >
              Переглянути всі статті
            </button>
          ) : (
            <Link
              href="/new-article"
              className={`button-primary ${css.emptyAction}`}
            >
              Опублікувати статтю
            </Link>
          )}
        </div>
      ) : (
        <>
          <ul className={css.articlesGrid}>
            {articles.map((article) => {
              const categoryLabel = resolveArticleCategory(
                article.category as CategoryLike,
                categoriesMap,
              );
              const owner = resolveOwnerInfo(article.ownerId as OwnerLike);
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

                    <h2 className={css.cardTitle}>{article.title}</h2>
                    <p className={css.cardExcerpt}>{article.article}</p>

                    <div className={css.cardFooter}>
                      <div className={css.cardAuthorRow}>
                        <Image
                          src={owner.avatarUrl}
                          alt={owner.name}
                          width={40}
                          height={40}
                          unoptimized
                          className={css.cardAuthorAvatar}
                        />
                        <div className={css.cardAuthorDetails}>
                          {owner.id ? (
                            <Link
                              href={`/authors/${owner.id}`}
                              className={css.cardAuthorName}
                            >
                              {owner.name}
                            </Link>
                          ) : (
                            <span className={css.cardAuthorName}>
                              {owner.name}
                            </span>
                          )}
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
    </Container>
  );
}
