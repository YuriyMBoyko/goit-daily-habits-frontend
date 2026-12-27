"use client";
import type { ReactNode } from "react";
import css from "./LoadMoreButton.module.css";

export interface LoadMoreButtonProps {
  onClick: () => void | Promise<void>;
  isLoading: boolean;
  hasMore: boolean;
  label?: string;
  loader?: ReactNode;
  className?: string;
}

export function LoadMoreButton({
  onClick,
  isLoading,
  hasMore,
  label = "Показати ще",
  loader,
  className,
}: LoadMoreButtonProps) {
  if (!hasMore) {
    return null;
  }

  const handleClick = () => {
    if (isLoading) return;
    void onClick();
  };

  return (
    <div className={`${css.wrapper} ${className ?? ""}`.trim()}>
      <button
        type="button"
        className={css.button}
        onClick={handleClick}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {label}
      </button>

      {isLoading && (
        <span className={css.loader} role="status" aria-live="polite">
          {loader ?? (
            <>
              <span className={css.spinner} aria-hidden="true" />
              <span>Завантаження...</span>
            </>
          )}
        </span>
      )}
    </div>
  );
}
