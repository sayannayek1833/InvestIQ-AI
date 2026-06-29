'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LoaderProps {
  size?: number;
  className?: string;
}

export function Loader({ size = 24, className }: LoaderProps) {
  return (
    <div className="flex items-center justify-center p-4">
      <Loader2 size={size} className={cn('animate-spin text-[#0071E3]', className)} />
    </div>
  );
}
