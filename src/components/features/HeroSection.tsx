'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SearchBox } from './SearchBox';
import { CompanySuggestions } from './CompanySuggestions';
import { useRouter } from 'next/navigation';

export function HeroSection() {
  const router = useRouter();

  const handleSearch = (ticker: string) => {
    router.push(`/research?q=${encodeURIComponent(ticker)}`);
  };

  return (
    <section className="py-16 md:py-24 text-center flex flex-col items-center justify-center space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8F2FF] text-[#0071E3] text-xs font-semibold tracking-wide"
      >
        <span>InvestIQ AI Platform</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-[48px] font-bold tracking-tight text-[#1D1D1F] leading-tight max-w-3xl"
      >
        AI Investment Research
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg sm:text-xl text-[#6E6E73] max-w-2xl font-normal leading-relaxed"
      >
        Professional AI-powered company research for smarter investment decisions.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-full pt-4 space-y-4"
      >
        <SearchBox onSearch={handleSearch} />
        <CompanySuggestions onSelect={handleSearch} />
      </motion.div>
    </section>
  );
}
