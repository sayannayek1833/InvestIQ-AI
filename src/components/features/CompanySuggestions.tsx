'use client';

import React from 'react';

export interface CompanySuggestion {
  name: string;
  ticker: string;
}

const POPULAR_COMPANIES: CompanySuggestion[] = [
  { name: 'Apple', ticker: 'AAPL' },
  { name: 'Microsoft', ticker: 'MSFT' },
  { name: 'Tesla', ticker: 'TSLA' },
  { name: 'Amazon', ticker: 'AMZN' },
  { name: 'NVIDIA', ticker: 'NVDA' },
  { name: 'Reliance', ticker: 'RELIANCE' },
  { name: 'Infosys', ticker: 'INFY' },
];

export interface CompanySuggestionsProps {
  onSelect?: (ticker: string) => void;
}

export function CompanySuggestions({ onSelect }: CompanySuggestionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
      <span className="text-xs font-medium text-[#6E6E73] mr-2">Popular:</span>
      {POPULAR_COMPANIES.map((company) => (
        <button
          key={company.ticker}
          type="button"
          onClick={() => onSelect && onSelect(company.ticker)}
          className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] hover:bg-[#E8F2FF] hover:border-[#0071E3]/30 hover:text-[#0071E3] transition-all cursor-pointer active:scale-95"
        >
          {company.name} <span className="text-[#6E6E73] font-mono text-[11px] ml-1">${company.ticker}</span>
        </button>
      ))}
    </div>
  );
}
