'use client';

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { formatPercentage } from '@/utils/percentage';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  subtitle?: string;
  icon?: React.ReactNode;
}

export function MetricCard({ title, value, change, subtitle, icon }: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-[#6E6E73]">{title}</span>
        {icon && <div className="text-[#0071E3]">{icon}</div>}
      </div>

      <div className="my-2">
        <div className="text-3xl font-bold text-[#1D1D1F] tracking-tight">{value}</div>
        {change !== undefined && (
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
                isPositive ? 'bg-[#EAFBEE] text-[#34C759]' : 'bg-[#FFEBEA] text-[#FF3B30]'
              }`}
            >
              {isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
              {formatPercentage(change)}
            </span>
            <span className="text-xs text-[#6E6E73]">vs prev period</span>
          </div>
        )}
      </div>

      {subtitle && <p className="text-xs text-[#6E6E73] mt-2 pt-2 border-t border-[#E5E5EA]">{subtitle}</p>}
    </Card>
  );
}
