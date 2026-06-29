'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            'flex h-12 w-full rounded-2xl border border-[#E5E5EA] bg-white px-5 py-3 text-base text-[#1D1D1F] placeholder:text-[#6E6E73] transition-all focus:border-[#0071E3] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/10 disabled:cursor-not-allowed disabled:opacity-40',
            error && 'border-[#FF3B30] focus:ring-[#FF3B30]/10',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-[#FF3B30] font-medium">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
