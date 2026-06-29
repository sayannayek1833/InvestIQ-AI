'use client';

import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { APP_CONSTANTS } from '@/constants/app.constants';

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">About {APP_CONSTANTS.name}</h1>
          <p className="text-[#6E6E73] mt-1 text-base">Enterprise multi-agent investment research platform built with Next.js 15 & React 19.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Architecture Stack</CardTitle>
            <CardDescription>Engineered according to Apple Human Interface Design principles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-[#1D1D1F] text-base leading-relaxed">
            <p>
              InvestIQ AI delivers institutional-grade equity research by orchestrating specialized AI agents.
              The system leverages Next.js 15 App Router, TypeScript strict mode, Zustand stores, and Framer Motion.
            </p>
            <div className="pt-4 border-t border-[#E5E5EA]">
              <span className="font-semibold text-xs uppercase tracking-wider text-[#6E6E73]">Current Version</span>
              <p className="font-mono text-sm mt-0.5 text-[#0071E3] font-semibold">{APP_CONSTANTS.version}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
