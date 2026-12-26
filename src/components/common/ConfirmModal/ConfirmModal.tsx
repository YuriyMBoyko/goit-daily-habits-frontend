'use client';

import { useEffect, useId, useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import styles from './ConfirmModal.module.css';

type ConfirmModalProps = {
  title: string;
  description?: string;
  confirmButtonText: string;
  cancelButtonText: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
};

function subscribe() {
  return () => {};
}

export default function ConfirmModal({
  title,
  description,
  confirmButtonText,
  cancelButtonText,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmModalProps) {
  const titleId = useId();
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onCancel]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onCancel();
    }
  }

  if (!isClient) {
    return null;
  }

  return createPortal(
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          type="button"
          className={styles.close_button}
          onClick={onCancel}
          aria-label="Закрити"
        >
          <svg
            className={styles.close_icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className={styles.text_block}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description && (
            <p className={styles.description}>{description}</p>
          )}
        </div>

        <div className={styles.buttons}>
          <button
            type="button"
            className={`${styles.button} ${styles.button_cancel}`}
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelButtonText}
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.button_confirm}`}
            onClick={onConfirm}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <span className={styles.loader} aria-label="Завантаження" />
            ) : (
              confirmButtonText
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

