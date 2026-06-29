'use client';

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search stocks, tickers, or financial reports...',
  onSearch,
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleClear = () => {
    setQuery('');
    if (onSearch) onSearch('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative w-full', className)}>
      <div className="relative flex items-center">
        <Search className="absolute left-4 h-5 w-5 text-[#86868B]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-2xl border border-[#E5E5EA] bg-white pl-11 pr-10 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-all focus:border-[#0071E3] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/10 shadow-sm"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 rounded-full p-1 text-[#86868B] hover:bg-[#F5F5F7]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  );
}
