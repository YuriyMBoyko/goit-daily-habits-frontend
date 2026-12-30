import React from 'react';
import styles from './CardGrid.module.css';

type ResponsiveObject = {
  mobile: number;
  tablet?: number;
  desktop?: number;
};

type ResponsiveValue = number | ResponsiveObject;

export interface CardGridProps {
  children: React.ReactNode;
  columns: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  gap?: ResponsiveValue;
  rowGap?: ResponsiveValue;
  columnGap?: ResponsiveValue;
  className?: string;
}

const resolveResponsive = (val: ResponsiveValue | undefined, fallback: ResponsiveValue) => {
  const target = val ?? fallback;
  if (typeof target === 'number') {
    return { mobile: target, tablet: target, desktop: target };
  }
  const tablet = target.tablet ?? target.mobile;
  const desktop = target.desktop ?? tablet;
  return {
    mobile: target.mobile,
    tablet,
    desktop,
  };
};

export default function CardGrid({
  children,
  columns,
  gap = 16,
  rowGap,
  columnGap,
  className = '',
}: CardGridProps) {
  const resolvedCols = resolveResponsive(columns, 1);
  const resolvedRow = resolveResponsive(rowGap, gap);
  const resolvedCol = resolveResponsive(columnGap, gap);

  const gridStyles = {
    '--row-gap-mobile': `${resolvedRow.mobile}px`,
    '--row-gap-tablet': `${resolvedRow.tablet}px`,
    '--row-gap-desktop': `${resolvedRow.desktop}px`,

    '--col-gap-mobile': `${resolvedCol.mobile}px`,
    '--col-gap-tablet': `${resolvedCol.tablet}px`,
    '--col-gap-desktop': `${resolvedCol.desktop}px`,

    '--cols-mobile': resolvedCols.mobile,
    '--cols-tablet': resolvedCols.tablet,
    '--cols-desktop': resolvedCols.desktop,
  } as React.CSSProperties;

  return (
    <div className={`${styles.grid} ${className}`} style={gridStyles}>
      {React.Children.map(children, (child) => (
        <div className={styles.item}>{child}</div>
      ))}
    </div>
  );
};