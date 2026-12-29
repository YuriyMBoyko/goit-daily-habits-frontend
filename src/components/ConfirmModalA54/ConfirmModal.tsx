'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/ui/Button/Button';
import styles from './ConfirmModal.module.css';

export interface ConfirmModalProps {
  title: string;
  subtitle?: string;
  confirmButtonText: string;
  cancelButtonText: string;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const noopSubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const FOCUSABLE_ELEMENTS_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export default function ConfirmModal({
  title,
  subtitle,
  confirmButtonText,
  cancelButtonText,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmModalProps) {
  const titleId = useId();
  const subtitleId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const onCancelRef = useRef(onCancel);
  const isMountedRef = useRef(true);
  const [isPending, setIsPending] = useState(false);
  const isClient = useSyncExternalStore(
    noopSubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const loading = isLoading || isPending;

  const closeModal = useCallback(() => {
    onCancelRef.current();
  }, []);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentElementOverflow =
      document.documentElement.style.overflow;
    const previouslyFocusedElement = document.activeElement as HTMLElement | null;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    modalRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== 'Tab') return;

      const modalElement = modalRef.current;
      if (!modalElement) return;

      const focusable = Array.from(
        modalElement.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS_SELECTOR)
      ).filter(
        (element) => !element.hasAttribute('disabled') && element.tabIndex !== -1
      );

      if (focusable.length === 0) {
        event.preventDefault();
        modalElement.focus();
        return;
      }

      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;
      const activeIndex = activeElement ? focusable.indexOf(activeElement) : -1;

      if (activeIndex === -1) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
        return;
      }

      if (event.shiftKey) {
        if (activeIndex === 0) {
          event.preventDefault();
          lastElement.focus();
        }
        return;
      }

      if (activeIndex === focusable.length - 1) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentElementOverflow;
      document.removeEventListener('keydown', handleKeyDown);

      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus();
      }
    };
  }, [closeModal, isClient]);

  const handleConfirm = useCallback(() => {
    if (loading) return;

    const result = onConfirm();

    if (result && typeof result.then === 'function') {
      setIsPending(true);

      void Promise.resolve(result)
        .catch((error: unknown) => {
          console.error('ConfirmModal onConfirm request failed:', error);
        })
        .finally(() => {
          if (isMountedRef.current) {
            setIsPending(false);
          }
        });
    }
  }, [loading, onConfirm]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  if (!isClient) {
    return null;
  }

  return createPortal(
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
      >
        <button
          type="button"
          className={styles.close_button}
          onClick={closeModal}
          aria-label="Закрити"
        >
          <svg
            className={styles.close_icon}
            width="24"
            height="24"
            aria-hidden="true"
          >
            <use href="/icons.svg#close" />
          </svg>
        </button>

        <div className={styles.title_wrapper}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {subtitle && (
            <p id={subtitleId} className={styles.subtitle}>
              {subtitle}
            </p>
          )}
        </div>

        <div className={styles.buttons}>
          <Button
            buttonStyle="secondary"
            onClick={closeModal}
            className={styles.button}
          >
            {cancelButtonText}
          </Button>

          <Button
            buttonStyle="primary"
            onClick={handleConfirm}
            className={`${styles.button} ${styles.confirmButton}`}
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <span
                className={styles.loader}
                role="status"
                aria-label="Завантаження"
              />
            ) : (
              confirmButtonText
            )}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}
