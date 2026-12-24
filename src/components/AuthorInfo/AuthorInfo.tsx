import type { User } from '@/types/user';
import css from './AuthorInfo.module.css';

export interface AuthorInfoProps {
  author: Pick<User, 'name' | 'avatarUrl' | 'articlesAmount'>;
}

export function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <section className={css.authorInfo}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={css.avatar}
        src={author.avatarUrl}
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

export default AuthorInfo;
