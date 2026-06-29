'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1D1D1F] flex flex-col selection:bg-[#E8F2FF] selection:text-[#0071E3]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 pt-24 pb-16 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
