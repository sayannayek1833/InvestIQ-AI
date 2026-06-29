'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/features/HeroSection';
import { FeatureCards } from '@/components/features/FeatureCards';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1D1D1F] flex flex-col justify-between selection:bg-[#E8F2FF] selection:text-[#0071E3]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-16 flex-1 flex flex-col justify-center">
        <HeroSection />
        <FeatureCards />
      </main>
      <Footer />
    </div>
  );
}
