import type { User } from '@/types/user';
import css from './AuthorInfo.module.css';

interface AuthorInfoProps {
  author: Pick<User, 'name' | 'avatarUrl' | 'articlesAmount'>;
}

export default function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <section className={css.authorInfo}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={css.avatar}
        src={author.avatarUrl ?? '/avatar-fallback.svg'}
        alt={`Фото автора ${author.name}`}
      />
      <div className={css.details}>
        <h1 className={css.name}>{author.name}</h1>
        <p className={css.articlesCount}>
          Опубліковані статті: {author.articlesAmount}
        </p>
      </div>
    </section>
  );
}
