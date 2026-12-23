'use client';

import Link from 'next/link';
import type { Article } from '@/types/article';
import css from './ArticlesCard.module.css';

type ArticlesCardProps = {
  article: Article;
  isSaved?: boolean;
  isSaving?: boolean;
  onToggleSave?: (articleId: string) => void;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

export default function ArticlesCard({
  article,
  isSaved = false,
  isSaving = false,
  onToggleSave,
}: ArticlesCardProps) {
  const categoryName =
    typeof article.category === 'string' ? '' : article.category.category;

  return (
    <article className={css.card}>
      <div className={css.image_wrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={css.image}
          src={article.img}
          alt={article.title}
          loading="lazy"
        />
      </div>

      <div className={css.content}>
        <div className={css.info}>
          {categoryName && <p className={css.category}>{categoryName}</p>}
          <h3 className={css.title}>{article.title}</h3>

          <div className={css.meta}>
            <p className={css.author}>{article.ownerId.name}</p>
            <p className={css.details}>
              <span>{formatDate(article.date)}</span>
              <span aria-hidden="true">•</span>
              <span className={css.rate}>
                {article.rate}
                <svg width={16} height={16} aria-hidden="true">
                  <use href="/icons.svg#bookmark" />
                </svg>
              </span>
            </p>
          </div>
        </div>

        <div className={css.actions}>
          <Link className={css.view_link} href={`/articles/${article._id}`}>
            Переглянути статтю
          </Link>
          <button
            type="button"
            className={`${css.save_button} ${isSaved ? css.save_button_active : ''}`}
            aria-label={isSaved ? 'Видалити зі збережених' : 'Зберегти статтю'}
            aria-pressed={isSaved}
            disabled={isSaving}
            onClick={() => onToggleSave?.(article._id)}
          >
            <svg width={24} height={24} aria-hidden="true">
              <use href="/icons.svg#bookmark" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
