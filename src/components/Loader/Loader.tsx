import styles from './Loader.module.css';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'error';
  fullScreen?: boolean;
  label?: string;
}

export default function Loader({
  size = 'medium',
  variant = 'default',
  fullScreen = false,
  label = 'Завантаження...',
}: LoaderProps) {
  const loaderContent = (
    <div
      className={`${styles.wrapper} ${styles[size]} ${styles[variant]}`}
      role='status'
      aria-live='polite'
      aria-label={label}
    >
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </div>
  );

  if (fullScreen) {
    return <div className={styles.overlay}>{loaderContent}</div>;
  }

  return loaderContent;
}