'use client';

import React from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Company } from '@/types/company';
import { formatCurrency } from '@/utils/currency';

export interface CompanyCardProps {
  company: Company;
  onSelect?: (ticker: string) => void;
}

export function CompanyCard({ company, onSelect }: CompanyCardProps) {
  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#1D1D1F]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-lg text-[#1D1D1F]">{company.name}</h4>
              <span className="text-xs font-mono text-[#6E6E73]">{company.ticker}</span>
            </div>
          </div>
          <Badge variant="default">{company.sector}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 my-2 border-y border-[#E5E5EA]">
          <div>
            <span className="text-xs text-[#6E6E73] block">Market Cap</span>
            <span className="text-sm font-semibold text-[#1D1D1F]">
              {formatCurrency(company.marketCap, company.currency, true)}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#6E6E73] block">Industry</span>
            <span className="text-sm font-medium text-[#1D1D1F] truncate block">
              {company.industry}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-end">
        <Button
          variant="text"
          size="sm"
          className="gap-1.5"
          onClick={() => onSelect && onSelect(company.ticker)}
        >
          Research Company <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
