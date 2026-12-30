import { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  href: string;
  width?: number;
  height?: number;
}

export const Icon = ({
  href,
  width = 32,
  height = 32,
  className,
  ...props
}: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      {...props}
    >
      <use href={href} />
    </svg>
  );
};