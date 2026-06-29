'use client';

import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface SearchBoxProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
  autoFocus?: boolean;
}

export function SearchBox({
  placeholder = 'Search any public company...',
  onSearch,
  className,
  autoFocus = false,
}: SearchBoxProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative w-full max-w-2xl mx-auto', className)}>
      <div className="relative flex items-center rounded-full bg-white border border-[#E5E5EA] shadow-lg shadow-black/[0.03] p-2 transition-all focus-within:border-[#0071E3] focus-within:ring-4 focus-within:ring-[#0071E3]/10">
        <div className="pl-4 pr-2 text-[#6E6E73] flex items-center gap-2">
          <Search className="h-6 w-6 text-[#0071E3]" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="h-12 w-full bg-transparent text-base text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none"
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="gap-2 shrink-0 rounded-full px-7 h-12 shadow-md shadow-[#0071E3]/20"
        >
          <Sparkles className="h-4 w-4" />
          <span>Start Research</span>
        </Button>
      </div>
    </form>
  );
}
