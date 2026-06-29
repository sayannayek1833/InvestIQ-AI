'use client';

import React from 'react';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Research } from '@/types/research';
import { formatDate } from '@/utils/date';

export interface ResearchCardProps {
  research: Research;
  onView?: (id: string) => void;
}

export function ResearchCard({ research, onView }: ResearchCardProps) {
  const statusVariantMap = {
    idle: 'secondary',
    analyzing: 'warning',
    synthesizing: 'default',
    completed: 'success',
    failed: 'danger',
  } as const;

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-[#0071E3]" />
            <span className="font-semibold text-base text-[#1D1D1F]">{research.ticker}</span>
          </div>
          <Badge variant={statusVariantMap[research.status] || 'default'}>
            {research.status}
          </Badge>
        </div>

        <p className="text-sm text-[#1D1D1F] font-medium mb-3 line-clamp-2">
          &ldquo;{research.query}&rdquo;
        </p>

        {research.summary && (
          <p className="text-xs text-[#6E6E73] line-clamp-2 mb-4">{research.summary}</p>
        )}
      </div>

      <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-[#6E6E73]">
          <Clock className="h-3.5 w-3.5" />
          <span>{formatDate(research.createdAt)}</span>
        </div>
        <Button
          variant="text"
          size="sm"
          className="gap-1 px-0"
          onClick={() => onView && onView(research.id)}
        >
          View Analysis <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </Card>
  );
}
