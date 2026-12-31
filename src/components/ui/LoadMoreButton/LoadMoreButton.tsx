'use client';

import React, { ReactNode } from 'react';
import Button, { ButtonAsButton } from '@/components/ui/Button/Button';
import styles from './LoadMoreButton.module.css';
import { LoaderProps } from '@/components/ui/Loader/Loader';

interface LoadMoreButtonProps extends Omit<ButtonAsButton, 'href'> {
  isLoading?: boolean;
  hasMore?: boolean;
  loader?: React.ReactElement<LoaderProps>;
}

export default function LoadMoreButton({
  isLoading = false,
  hasMore = true,
  children = 'Показати ще',
  loader,
  onClick,
  disabled,
  className,
  buttonStyle,
  ...props
}: LoadMoreButtonProps) {
  if (!hasMore) {
    return null;
  }

  const invertedStyle =
    (buttonStyle === 'primary') ? 'secondary' : 'primary';

  const styledLoader =
    loader && React.isValidElement(loader)
      ? React.cloneElement(loader, {
          loaderStyle: loader.props.loaderStyle ?? invertedStyle,
        })
      : null;

  return (
    <Button
      {...props}
      buttonStyle={buttonStyle}
      onClick={onClick}
      disabled={isLoading || disabled}
      aria-busy={isLoading}
      className={`${styles.loadMoreButton} ${className || ''}`.trim()}
    >
      <span className={isLoading ? styles.hidden : undefined}>
        {children}
      </span>
      {isLoading && (
        <span className={styles.loaderWrapper}>
          {styledLoader}
        </span>
      )}
    </Button>

    //   {isLoading && (
    //     <span className={styles.loader} role='status' aria-live='polite'>
    //       {loader ?? (
    //         <>
    //           <span className={styles.spinner} aria-hidden='true' />
    //           <span>Завантаження...</span>
    //         </>
    //       )}
    //     </span>
    //   )}
    // </div>
  );
}