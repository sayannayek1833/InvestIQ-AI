'use client';

import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = 'Start your first AI research',
  description = 'Analyze financials, valuation multiples, and news sentiment for any public company.',
  actionLabel = 'Research Company',
  onAction,
}: EmptyStateProps) {
  return (
    <Card className="w-full text-center py-16 px-6 bg-white border-[#E5E5EA]">
      <CardContent className="flex flex-col items-center justify-center space-y-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E8F2FF] text-[#0071E3] shadow-xs">
          <Search className="h-10 w-10" />
        </div>
        <div className="space-y-2 max-w-md">
          <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">{title}</h3>
          <p className="text-sm text-[#6E6E73] leading-relaxed">{description}</p>
        </div>
        {onAction && (
          <Button variant="primary" size="lg" onClick={onAction} className="gap-2 rounded-full">
            <Sparkles className="h-4 w-4" />
            <span>{actionLabel}</span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
