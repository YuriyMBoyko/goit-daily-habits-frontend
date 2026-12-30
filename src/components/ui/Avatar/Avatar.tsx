import Image from 'next/image';
import styles from './Avatar.module.css';
import { Icon } from '../Icon/Icon';

interface AvatarProps {
  src?: string;
  href?: string;
  alt?: string;
  width?: number;
  height?: number;
//  size?: number;
  className?: string;
  isPriority?: boolean;
}

export default function Avatar({
  src,
  href,
  alt = 'Avatar',
  width = 40,
  height = 40,
  className = '',
  isPriority = false,
}: AvatarProps){
  return (
    <div className={`${styles.avatar_wrapper} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt?.trim() || ''}
          {...(width !== undefined && { width })}
          {...(height !== undefined && { height })}
//          sizes={`${size}px`}
          className={styles.avatar_image}
          {...(isPriority ? { priority: true } : { loading: 'lazy' })}
        />
      ) : (
        <Icon
          href={href || '#'}
          {...(width !== undefined && { width })}
          {...(height !== undefined && { height })}
          className={styles.avatar_svg}
          aria-hidden={undefined}
          role="img"
          aria-label={alt?.trim()}
        />
      )}
    </div>
  );
};