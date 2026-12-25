import Link from 'next/link';
import css from './MessageNoStories.module.css';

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
    <div className={css.card} data-variant={variant}>
      <p className={css.message}>{text}</p>
      <Link className={`button-primary ${css.action}`} href={href}>
        {buttonText}
      </Link>
    </div>
  );
}
