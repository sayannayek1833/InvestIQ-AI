'use client';

import React from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { InvestmentReport } from '@/types/report';
import { formatCurrency } from '@/utils/currency';
import { formatPercentage } from '@/utils/percentage';

export interface ReportCardProps {
  report: InvestmentReport;
  onSelect?: (id: string) => void;
}

export function ReportCard({ report, onSelect }: ReportCardProps) {
  const isBuy = report.recommendation.includes('BUY');

  return (
    <Card className="flex flex-col justify-between border-[#0071E3]/20 bg-gradient-to-br from-white to-[#F5F5F7]/40">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F2FF] text-[#0071E3]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-lg text-[#1D1D1F]">{report.companyName}</h4>
              <span className="text-xs font-mono text-[#6E6E73]">{report.ticker}</span>
            </div>
          </div>
          <Badge variant={isBuy ? 'success' : 'warning'}>
            {report.recommendation}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 py-3 my-2 rounded-xl bg-[#F5F5F7] p-4">
          <div>
            <span className="text-xs text-[#6E6E73] block">Target Price</span>
            <span className="text-base font-bold text-[#1D1D1F]">
              {formatCurrency(report.targetPrice)}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#6E6E73] block">Upside</span>
            <span className={`text-base font-bold ${isBuy ? 'text-[#34C759]' : 'text-[#FF9F0A]'}`}>
              {formatPercentage(report.upsidePotentialPercentage)}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#6E6E73] line-clamp-3 my-3">{report.executiveSummary}</p>
      </div>

      <div className="pt-2 flex items-center justify-end">
        <Button
          variant="primary"
          size="sm"
          className="gap-1.5 w-full sm:w-auto"
          onClick={() => onSelect && onSelect(report.id)}
        >
          Read Full Report <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
