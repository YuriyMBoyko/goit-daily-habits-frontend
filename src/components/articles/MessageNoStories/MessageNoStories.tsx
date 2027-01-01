 import Button from '@/components/ui/Button/Button';
import styles from './MessageNoStories.module.css';

interface MessageNoStoriesProps {
  text: string;
  buttonText: string;
  href: string;
  variant?: 'default' | 'author';
}

export default function MessageNoStories({
  text,
  buttonText,
  href,
  variant = 'default',
}: MessageNoStoriesProps) {
  return (
    <div className={styles.card} data-variant={variant}>
      <p className={styles.message}>{text}</p>
      <Button
        buttonStyle='primary'
        className={styles.action} 
        href={href}
        aria-label={buttonText}
      >
        {buttonText}
      </Button>
    </div>
  );
}
