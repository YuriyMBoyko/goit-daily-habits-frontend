'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Article } from '@/types/article';
import Button from '@/components/ui/Button/Button';
import ErrorWhileSavingModal from '@/components/common/ErrorWhileSavingModal/ErrorWhileSavingModal';
import { useAuthStore } from '@/lib/store/authStore';
import Loader from '@/components/ui/Loader/Loader';
import styles from './ArticleCard.module.css';
import { showErrorToast } from '@/lib/utils/handleError';
import { useToggleArticleSaved } from '@/lib/hooks/useToggleArticleSaved';

type ArticleCardProps = {
  article: Article;
  className?: string;
//  isSaved?: boolean;
//  isSaving: boolean;
  onToggleSaved?: (articleId: string, save: boolean) => void;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

export default function ArticleCard({
  article,
  className,
//  isSaved = false,
//  isSaving = false,
  onToggleSaved,
}: ArticleCardProps) {
  const articleHref = `/articles/${encodeURIComponent(article._id)}`;
  const loginHref = `/auth/login`;
  const registerHref = `/auth/register`;

  const user = useAuthStore((state) => state.user);
  const [isSaving, setIsSaving] = useState(false);
  const isLoggedIn = Boolean(user);

  const categoryName =
    typeof article.category === 'string' ? '' : article.category.name;
  const cardClassName = [styles.card, className].filter(Boolean).join(' ');

  const [ isLogoutModalOpen, setIsLogoutModalOpen ] = useState(false);

  const { mutate: toggleSave, isPending } = useToggleArticleSaved();

  const handleToggleSaved = async (articleId: string, save: boolean) => {
    if (!isLoggedIn) {
      setIsLogoutModalOpen(true);
    } else {
      onToggleSaved?.(article._id, save);
      setIsSaving(true);
      try {
        toggleSave({ articleId, save });
        //   articleId: article._id,
        //   save: !article.isSaved, // передаємо протилежний стан
        // });
        // await toggleArticleSaved(articleId, save);
      } catch(error) {
        showErrorToast(error, 'Помилка додавання/видалення статті до/з обраних');
      } finally {
        setIsSaving(false);
      }
    }
  }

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
              {article.savesCount ?? '0'}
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
            {isSaving && isPending ? (
              <Loader size="small" loaderStyle="primary" />
            ) : (
              'Переглянути статтю'
            )}
          </Button>

          {!(article.isAuthor || (article.ownerId?._id === user?._id)) &&
            <Button
              buttonStyle={isLoggedIn && article.isSaved ? 'primary' : 'secondary'}
              isIcon
              disableEffects={true}
              // className={`${styles.save_button} ${isSaved ? styles.save_button_active : ''}`}
              className={styles.save_button}
              aria-label={article.isSaved ? 'Видалити зі збережених' : 'Зберегти статтю'}
              aria-pressed={article.isSaved}
              disabled={isSaving}
              onClick={() => handleToggleSaved(article._id, !article.isSaved)}
            >
              <svg width={24} height={24} aria-hidden="true">
                <use href="/icons.svg#bookmark" />
              </svg>
            </Button>
          }
        </div>
      </div>

      {isLogoutModalOpen && 
        <ErrorWhileSavingModal 
          title='Помилка під час збереження'
          subtitle='Щоб зберегти статтю Вам треба увійте; якщо ще немає облікового запису зареєструйтесь'
          firstButtonText='Увійти'
          secondButtonText='Зареєструватись'
          firstButtonHref={loginHref}
          secondButtonHref={registerHref}
          onClose={() => setIsLogoutModalOpen(false)}
        />
      }
    </article>
  );
}
