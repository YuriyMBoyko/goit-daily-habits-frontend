import Link, { LinkProps } from 'next/link';
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

interface CommonProps {
  children?: ReactNode; 
  buttonStyle?: 'primary' | 'secondary';
  buttonSize?: 'normal' | 'small';
  isIcon?: boolean;
  className?: string;
  disableEffects?: boolean;
}

export type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
    href?: undefined;
    buttonType?: 'button' | 'submit';
  };

export type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  Omit<LinkProps, 'href'> & {
    href: string;
    buttonType?: 'link';
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const { 
    children,
    buttonStyle = 'primary', 
    buttonSize = 'normal', 
    isIcon = false,
    className,
    disableEffects = false,
    ...restProps
  } = props;

  const buttonClassName = [
    'button',
    buttonStyle,
    isIcon && 'icon',
    (buttonSize === 'normal') ? '' : buttonSize
  ]
    .filter(Boolean)
    .join('_');

  const combinedClassName = [
    styles[buttonClassName],
    className,
    disableEffects ? styles.disable_effects : undefined
  ]
    .filter(Boolean)
    .join(' ');

//  if (props.href !== undefined && props.href.trim() !== '') {
  if (restProps.href !== undefined) {
    const {
      href,
      // children: _children,
      // buttonStyle: _style,
      // buttonSize: _size,
      // isIcon: _isIcon,
      // buttonType: _type,
      // className: _class,
      ...linkRestProps
    } = restProps;

    return (
      <Link {...linkRestProps} href={href || '#'} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  const {
    buttonType = 'button',
    // children: _children,
    // href: _href,
    // buttonStyle: _style,
    // buttonSize: _size,
    // isIcon: _isIcon,
    // className: _class,
    ...buttonRestProps
  } = restProps;

  return (
    <button {...buttonRestProps} type={buttonType} className={combinedClassName}>
      {children}
    </button>
  );
}