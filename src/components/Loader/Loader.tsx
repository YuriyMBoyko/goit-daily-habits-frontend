import styles from "./Loader.module.css";

interface LoaderProps {
  size?: "small" | "medium" | "large";
  fullScreen?: boolean;
  label?: string;
}

export default function Loader({
  size = "medium",
  fullScreen = false,
  label = "Завантаження...",
}: LoaderProps) {
  const loaderContent = (
    <div
      className={`${styles.wrapper} ${styles[size]}`}
      role="status"
      aria-live="polite"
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
