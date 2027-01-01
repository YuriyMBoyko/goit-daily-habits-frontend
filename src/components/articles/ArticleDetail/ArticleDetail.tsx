'use client';

import Image from 'next/image';
import { Toaster } from 'react-hot-toast';
import Container from '@/components/layout/Container/Container';
import Button from '@/components/ui/Button/Button';
import type { Article } from '@/types/article';
import { useArticleSave } from './useArticleSave';
import css from './ArticleDetail.module.css';

export type ArticleDetailData = Pick<Article, '_id' | 'title' | 'article' | 'img' | 'date'> & {
  ownerId?: string | Article['ownerId'] | null;
  author?: Article['ownerId'] | null;
};

export interface ArticleDetailProps {
  article: ArticleDetailData;
  onGuestSave: () => void;
}

function PublicationDate({ date }: { date: string }) {
  const iso = date?.split('T')[0];
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(iso) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(iso).toISOString().slice(0, 10) !== iso
  ) {
    return <span>—</span>;
  }

  return <time dateTime={iso}>{iso.split('-').reverse().join('.')}</time>;
}

export default function ArticleDetail({ article, onGuestSave }: ArticleDetailProps) {
  const { _id, title, img, date, ownerId, author } = article;
  const owner = typeof ownerId === 'object' ? ownerId : null;
  const name = author?.name?.trim() || owner?.name?.trim();
  const { saved, pending, verify, toggle, toasterId } = useArticleSave(_id, onGuestSave);

  return (
    <article className={css.detail}>
      <Container className={css.header}>
        <header className={css.info}>
          <h1 className={css.title}>{title}</h1>
          <p className={css.meta}>
            <strong>Автор статті</strong>
            <span>{name || 'Невідомий автор'}</span>
          </p>
          <p className={css.meta}>
            <strong>Опубліковано</strong>
            <PublicationDate date={date} />
          </p>
        </header>
        {img && /^(https?:\/\/|\/[^/])/i.test(img) && (
          <Image
            className={css.image}
            src={img}
            alt={title}
            width={643}
            height={521}
            loading="eager"
            unoptimized
          />
        )}
      </Container>
      <Container className={css.content}>
        <div className={css.body}>{article.article}</div>
        <aside className={css.card}>
          <h2 className={css.heading}>Збережіть собі статтю</h2>
          <p>Вона буде доступна у вашому профілі у розділі збережене</p>
          <Button
            buttonType="button"
            className={css.button}
            disabled={pending}
            aria-busy={pending}
            aria-pressed={verify ? undefined : saved}
            onClick={toggle}
          >
            {pending && <span className={css.spinner} aria-hidden="true" />}
            {pending
              ? 'Оновлення…'
              : verify
                ? 'Перевірити стан'
                : saved ? 'Збережено' : 'Зберегти'}
          </Button>
        </aside>
      </Container>
      <Toaster toasterId={toasterId} />
    </article>
  );
}
