'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'hero' | 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'small' | 'caption';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
  as?: React.ElementType;
}

const Typography = forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = 'body', weight = 'normal', color = 'primary', as, children, ...props }, ref) => {
    const Component = as || getDefaultElement(variant);

    return (
      <Component
        ref={ref}
        className={cn(
          // Base styles
          'font-sans',
          // Variants
          {
            'text-hero md:text-hero font-extrabold leading-tight': variant === 'hero',
            'text-section md:text-section font-bold leading-tight': variant === 'h1',
            'text-3xl md:text-4xl font-bold leading-tight': variant === 'h2',
            'text-subsection font-semibold leading-snug': variant === 'h3',
            'text-xl font-semibold leading-snug': variant === 'h4',
            'text-base leading-relaxed': variant === 'body',
            'text-sm leading-relaxed': variant === 'small',
            'text-xs leading-normal': variant === 'caption',
          },
          // Weights
          {
            'font-light': weight === 'light',
            'font-normal': weight === 'normal',
            'font-medium': weight === 'medium',
            'font-semibold': weight === 'semibold',
            'font-bold': weight === 'bold',
            'font-extrabold': weight === 'extrabold',
          },
          // Colors
          {
            'text-white': color === 'primary',
            'text-gray-400': color === 'secondary',
            'text-yellow-500': color === 'accent',
            'text-gray-500': color === 'muted',
          },
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

function getDefaultElement(variant: string): React.ElementType {
  switch (variant) {
    case 'hero':
    case 'h1':
      return 'h1';
    case 'h2':
      return 'h2';
    case 'h3':
      return 'h3';
    case 'h4':
      return 'h4';
    case 'body':
      return 'p';
    case 'small':
    case 'caption':
      return 'span';
    default:
      return 'p';
  }
}

Typography.displayName = 'Typography';

export { Typography };