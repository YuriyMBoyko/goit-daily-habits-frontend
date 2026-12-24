'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import css from './ErrorWhileSavingModal.module.css';

interface ErrorWhileSavingModalProps {
  onClose: () => void;
}

export default function ErrorWhileSavingModal({
  onClose,
}: ErrorWhileSavingModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={css.backdrop} onClick={onClose}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="error-saving-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={css.close_button}
          onClick={onClose}
          aria-label="Закрити"
        >
          <svg
            className={css.close_icon}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2 id="error-saving-title" className={css.title}>
          Помилка під час збереження
        </h2>
        <p className={css.text}>
          Щоб зберегти статтю вам треба увійти, якщо ще немає облікового запису
          зареєструйтесь
        </p>

        <div className={css.actions}>
          <Link href="/auth/login" className={css.login_link} onClick={onClose}>
            Увійти
          </Link>
          <Link
            href="/auth/register"
            className={css.register_link}
            onClick={onClose}
          >
            Зареєструватись
          </Link>
        </div>
      </div>
    </div>
  );
}
