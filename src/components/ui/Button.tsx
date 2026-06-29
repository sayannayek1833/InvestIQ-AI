'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 disabled:opacity-40 disabled:pointer-events-none active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-[#0071E3] text-white hover:bg-[#0066CC] shadow-xs font-semibold',
        secondary: 'bg-white text-[#1D1D1F] border border-[#E5E5EA] hover:bg-[#F5F5F7] hover:border-[#D1D1D6]',
        text: 'bg-transparent text-[#0071E3] hover:text-[#0066CC] hover:bg-[#F5F5F7] font-medium',
        ghost: 'bg-transparent text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]',
      },
      size: {
        sm: 'h-9 px-4 text-xs rounded-full',
        md: 'h-11 px-6 text-sm rounded-full',
        lg: 'h-13 px-8 text-base rounded-full',
        icon: 'h-10 w-10 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
