import Avatar from '@/components/ui/Avatar/Avatar';
import Button from '@/components/ui/Button/Button';
import type { User } from '@/types/user';
import styles from './AuthorCard.module.css';

export interface AuthorCardProps {
  author: Pick<User, '_id' | 'name' | 'avatarUrl' | 'articlesAmount'>;
  className?: string;
}

export default function AuthorCard({ author, className }: AuthorCardProps) {
  const profileHref = `/authors/${encodeURIComponent(author._id)}`;

  return (
    <div className={className}>
      <div className={styles.card}>
        <Avatar
          className={styles.avatar}
          src={author?.avatarUrl?.trim() || '/placeholder_image.webp'}
          alt={`Аватар користувача ${author.name}`}
          width={178}
          height={178}
        />

        <div className={styles.content}>
          <h3 className={styles.author_name}>{author.name}</h3>

          <Button
            buttonStyle='secondary'
            className={styles.profile_link}
            href={profileHref}
            aria-label={`Переглянути профіль користувача ${author.name}`}
          >
            Переглянути профіль
          </Button>
        </div>
      </div>
    </div>
  );
}