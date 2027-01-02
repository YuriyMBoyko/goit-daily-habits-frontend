'use client';

import { useEffect, useCallback, useId } from 'react';
import type { MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import styles from './ErrorWhileSavingModal.module.css';
import Button from '@/components/ui/Button/Button';

type ErrorWhileSavingModalProps = {
  title: string;
  subtitle?: string;
  firstButtonText: string;
  secondButtonText: string;
  firstButtonHref?: string;
  secondButtonHref?: string;
  onFirstButtonClick?: () => void;
  onSecondButtonClick?: () => void;
  onClose?: () => void;
  isLoading?: boolean;
};

export default function ErrorWhileSavingModal({
  title,
  subtitle='',
  firstButtonText,
  secondButtonText,
  firstButtonHref,
  secondButtonHref,
  onFirstButtonClick,
  onSecondButtonClick,
  onClose,
  isLoading = false,
}: ErrorWhileSavingModalProps) {
  const titleId = useId();

  const handleFirstButtonClick = useCallback(() => {
    onFirstButtonClick?.();
  }, [onFirstButtonClick]);

  const handleSecondButtonClick = useCallback(() => {
    onSecondButtonClick?.();
  }, [onSecondButtonClick]);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentElementOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose?.();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentElementOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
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
          onClick={onClose}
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
            href={firstButtonHref}
            onClick={handleFirstButtonClick}
            className={styles.button}
            disabled={isLoading}
          >
            {firstButtonText}
          </Button>

          <Button 
            buttonStyle='primary'
            href={secondButtonHref}
            onClick={handleSecondButtonClick}
            className={styles.button}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {secondButtonText}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}