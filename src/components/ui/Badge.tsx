'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#E8F2FF] text-[#0071E3]',
        secondary: 'bg-[#F5F5F7] text-[#6E6E73]',
        success: 'bg-[#EAFBEE] text-[#34C759]',
        warning: 'bg-[#FFF8E6] text-[#FF9F0A]',
        danger: 'bg-[#FFEBEA] text-[#FF3B30]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
