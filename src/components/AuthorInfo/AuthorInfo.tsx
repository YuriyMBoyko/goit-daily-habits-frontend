import Avatar from '@/components/ui/Avatar/Avatar';
import type { User } from '@/types/user';
import styles from './AuthorInfo.module.css';

export interface AuthorInfoProps {
  author: Pick<User, 'name' | 'avatarUrl' | 'articlesAmount'>;
  className?: string;
}

export default function AuthorInfo({
  author,
  className = '',
}: AuthorInfoProps) {
  return (
    <section className={`${styles.author_info} ${className}`}>
      <Avatar
        className={styles.avatar}
        src={author.avatarUrl?.trim() || '/placeholder_image.webp'}
        alt={`Фото автора ${author.name}`}
        width={120}
        height={120}
        isPriority
      />

      <div className={styles.details}>
        <h1 className={styles.name}>{author.name}</h1>
        <p className={styles.articles_amount}>
          Опубліковано статей: {author.articlesAmount}
        </p>
      </div>
    </section>
  );
}
