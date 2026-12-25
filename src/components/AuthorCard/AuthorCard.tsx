import Link from 'next/link';
import type { User } from '@/types/user';
import css from './AuthorCard.module.css';

export interface AuthorCardProps {
  author: Pick<User, '_id' | 'name' | 'avatarUrl' | 'articlesAmount'>;
}

export function AuthorCard({ author }: AuthorCardProps) {
  const profileHref = `/authors/${encodeURIComponent(author._id)}`;

  return (
    <article className={css.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={css.avatar}
        src={author.avatarUrl}
        alt={`Аватар користувача ${author.name}`}
      />

      <div className={css.info}>
        <h3 className={css.name}>{author.name}</h3>
        <p className={css.articlesCount}>
          Кількість статей: {author.articlesAmount}
        </p>
      </div>

      <Link
        className={css.profileLink}
        href={profileHref}
        aria-label={`Переглянути профіль користувача ${author.name}`}
      >
        Переглянути профіль
      </Link>
    </article>
  );
}

export default AuthorCard;
