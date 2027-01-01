'use client';

import { useEffect, useCallback, /*useRef,*/ useId, useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import styles from './ConfirmModal.module.css';
import Button from '@/components/ui/Button/Button';
import Loader from '@/components/ui/Loader/Loader';

type ConfirmModalProps = {
  title: string;
  subtitle?: string;
  confirmButtonText: string;
  cancelButtonText: string;
  onConfirm: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
};

function subscribe() {
  return () => {};
}

export default function ConfirmModal({
  title,
  subtitle='',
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
//  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  const handleCancel = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentElementOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
//    confirmButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        handleCancel();
      }
/*
      if (event.key === 'Enter') {
        event.preventDefault();
        onConfirm();
      }
*/
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentElementOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleCancel, onConfirm]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      handleCancel();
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
          onClick={handleCancel}
          aria-label="Закрити"
        >
          <svg className={styles.close_icon} width="24" height="24" aria-hidden="true">
            <use href={'/icons.svg#close'} />
          </svg>
        </button>

        <div className={styles.title_wrapper}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {subtitle && (
            <p className={styles.subtitle}>{subtitle}</p>
          )}
        </div>

        <div className={styles.buttons}>
          <Button
            buttonStyle='secondary'
            onClick={handleCancel}
            className={styles.button}
            disabled={isLoading}
          >
            {cancelButtonText}
          </Button>

          <Button 
            buttonStyle='primary'
            onClick={onConfirm}
            className={styles.button}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading 
            ? (
              <Loader size="small" loaderStyle="secondary" />
            ) : (
              confirmButtonText
            )}
          </Button>
          {/* <button
            // ref={confirmButtonRef}
            type="button"
            className={`button-primary ${styles.button}`}
            onClick={onConfirm}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <span className={styles.loader} aria-label="Завантаження" />
            ) : (
              confirmButtonText
            )}
          </button> */}
        </div>
      </div>
    </div>,
    document.body
  );
}

