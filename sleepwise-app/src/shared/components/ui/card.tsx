'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const variantStyles = {
  default: 'bg-bg-surface border border-border-default',
  surface: 'bg-bg-surface border border-border-default shadow-sm',
  elevated: 'bg-bg-elevated border border-border-default shadow-md',
} as const;

const paddingStyles = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
} as const;

export interface CardProps {
  variant?: keyof typeof variantStyles;
  padding?: keyof typeof paddingStyles;
  className?: string;
  children?: ReactNode;
}

/** Content container with consistent border, background, and radius styling. */
export function Card({
  variant = 'default',
  padding = 'md',
  className,
  children,
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg',
        variantStyles[variant],
        paddingStyles[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}
