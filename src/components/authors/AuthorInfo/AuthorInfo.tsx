import Avatar from '@/components/ui/Avatar/Avatar';
import type { User } from '@/types/user';
import styles from './AuthorInfo.module.css';

export interface AuthorInfoProps {
  author: Pick<User, '_id' | 'name' | 'avatarUrl' | 'articlesAmount' | 'savedArticlesAmount'>;
  className?: string;
}

export default function AuthorInfo({
  author,
  className,
}: AuthorInfoProps) {
  const mergedClassName = [styles.card, className].filter(Boolean).join(' ');

  return (
    <div className={mergedClassName}>
      <Avatar
        className={styles.avatar}
        src={author?.avatarUrl?.trim() || '/placeholder_image.webp'}
        alt={`Аватар користувача ${author.name}`}
        width={199}
        height={199}
      />

      <div className={styles.content}>
        <h3 className={styles.author_name}>{author.name}</h3>
        <p className={styles.author_saved_articles}>Збережень: <span className={styles.author_saved_articles_amount}>{author.savedArticlesAmount ?? 0}</span></p>
      </div>
    </div>
  );
}