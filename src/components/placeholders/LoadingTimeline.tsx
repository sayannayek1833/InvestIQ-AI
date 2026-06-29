'use client';

import React from 'react';
import { Sparkles, CheckCircle2, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

const steps = [
  { id: 1, title: 'Parsing Financial Filings', status: 'completed' },
  { id: 2, title: 'Evaluating Earnings Transcripts & Guidance', status: 'completed' },
  { id: 3, title: 'Synthesizing Multi-Agent Market Sentiment', status: 'in_progress' },
  { id: 4, title: 'Generating Valuation Report & Price Target', status: 'pending' },
];

export function LoadingTimeline() {
  return (
    <Card className="w-full border-[#0071E3]/20 bg-white">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F2FF] text-[#0071E3]">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <CardTitle className="text-xl">AI Agent Thinking...</CardTitle>
            <p className="text-xs text-[#6E6E73]">Autonomous investment analysis in progress</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#E5E5EA]">
          {steps.map((step) => (
            <div key={step.id} className="relative flex items-center gap-4 pl-8">
              <div className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white z-10">
                {step.status === 'completed' ? (
                  <CheckCircle2 className="h-5 w-5 text-[#34C759]" />
                ) : step.status === 'in_progress' ? (
                  <Loader2 className="h-5 w-5 text-[#0071E3] animate-spin" />
                ) : (
                  <div className="h-3 w-3 rounded-full bg-[#E5E5EA]" />
                )}
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    step.status === 'completed'
                      ? 'text-[#1D1D1F]'
                      : step.status === 'in_progress'
                      ? 'text-[#0071E3]'
                      : 'text-[#6E6E73]'
                  }`}
                >
                  {step.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
