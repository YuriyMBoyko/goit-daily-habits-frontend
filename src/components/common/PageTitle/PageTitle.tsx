import { ReactNode } from 'react';
import styles from './PageTitle.module.css';

interface PageTitleProps {
  className?: string;
  children: ReactNode;
}

export default function PageTitle({ className, children }: PageTitleProps) {
  return <h1 className={`${styles.page_title} ${className}`}>{children}</h1>;
}