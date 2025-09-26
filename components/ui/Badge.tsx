import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'brand' | 'accent' | 'inverted';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

type VariantClasses = {
  outer: string;
  inner: string;
};

const badgeVariants: Record<NonNullable<BadgeProps['variant']>, VariantClasses> = {
  default: {
    outer: 'border border-brand/20 bg-brand/10',
    inner: 'text-brand',
  },
  brand: {
    outer: 'border border-brand/20 bg-brand/10',
    inner: 'text-brand',
  },
  accent: {
    outer: 'border border-accent/20 bg-accent/10',
    inner: 'text-navy',
  },
  inverted: {
    outer: 'border border-neutral-contrast/20 bg-neutral-contrast/10',
    inner: 'text-neutral-contrast',
  },
};

const sizeClasses: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'px-3 py-1 text-xs',
  md: 'px-3.5 py-1.5 text-sm',
};

const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'sm',
  className,
  children,
  ...props
}) => {
  const v = badgeVariants[variant];

  return (
    <span
      className={cn(
        'inline-flex rounded-full align-middle',
        v.outer,
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full font-medium',
          sizeClasses[size],
          v.inner,
        )}
      >
        {children}
      </span>
    </span>
  );
};

export default Badge;