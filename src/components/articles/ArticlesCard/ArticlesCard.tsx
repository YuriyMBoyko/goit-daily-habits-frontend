'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/types/article';
import Button from '@/components/ui/Button/Button';
import styles from './ArticlesCard.module.css';

type ArticlesCardProps = {
  article: Article;
  className?: string;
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
  className,
  isSaved = false,
  isSaving = false,
  onToggleSave,
}: ArticlesCardProps) {
  const articleHref = `/articles/${encodeURIComponent(article._id)}`;

  const categoryName =
    typeof article.category === 'string' ? '' : article.category.name;
  const cardClassName = [styles.card, className].filter(Boolean).join(' ');

  return (
    <article className={cardClassName}>
      <div className={styles.image_wrapper}>
        <Image
          src={article.img?.trim() || '/placeholder_image.webp'}
          alt={article.title?.trim() || ''}
          fill
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.title_wrapper}>
          {categoryName && <p className={styles.category}>{categoryName}</p>}
          <h3 className={styles.title}>{article.title}</h3>
        </div>

        <div className={styles.meta}>
          <p className={styles.author}>{article.ownerId.name}</p>
          <p className={styles.details}>
            <span>{formatDate(article.date)}</span>
            <span className={styles.delimiter} aria-hidden="true">•</span>
            <span className={styles.rate}>
              {article.rate}
              <svg width={16} height={16} aria-hidden="true">
                <use href="/icons.svg#bookmark" />
              </svg>
            </span>
          </p>
        </div>

        <div className={styles.actions}>
          <Button
            buttonStyle='secondary'
            className={styles.article_link}
            href={articleHref}
            aria-label={`Переглянути статтю ${article.title}`}
          >
            Переглянути статтю
          </Button>

          <Button
            buttonStyle='secondary'
            isIcon
            className={`${styles.save_button} ${isSaved ? styles.save_button_active : ''}`}
            aria-label={isSaved ? 'Видалити зі збережених' : 'Зберегти статтю'}
            aria-pressed={isSaved}
            disabled={isSaving}
            onClick={() => onToggleSave?.(article._id)}
          >
            <svg width={24} height={24} aria-hidden="true">
              <use href="/icons.svg#bookmark" />
            </svg>
          </Button>
        </div>
      </div>
    </article>
  );
}
