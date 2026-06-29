'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { SearchBox } from '@/components/features/SearchBox';
import { CompanySuggestions } from '@/components/features/CompanySuggestions';
import { MetricCard } from '@/components/cards/MetricCard';
import { Badge } from '@/components/ui/Badge';
import { TrendingUp, Activity, Cpu, ShieldCheck } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  const handleSearch = (ticker: string) => {
    router.push(`/research?q=${encodeURIComponent(ticker)}`);
  };

  return (
    <PageLayout>
      <div className="space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">Dashboard</h1>
          <p className="text-[#6E6E73] mt-1 text-base">Overview of AI agent activities, quick statistics, and company research.</p>
        </div>

        {/* Section 1: Search Company */}
        <Card className="bg-gradient-to-b from-white to-[#F5F5F7]/50 border-[#E5E5EA]">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">Search Company</CardTitle>
            <CardDescription>Initiate real-time multi-agent financial research on any ticker.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 max-w-2xl mx-auto">
            <SearchBox onSearch={handleSearch} />
            <CompanySuggestions onSelect={handleSearch} />
          </CardContent>
        </Card>

        {/* Section 2: Quick Statistics */}
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] mb-4">Quick Statistics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="Total Companies Tracked" value="5,420+" change={4.2} icon={<TrendingUp className="h-5 w-5" />} />
            <MetricCard title="Active Agent Threads" value="12 Nodes" subtitle="LangGraph Execution" icon={<Cpu className="h-5 w-5" />} />
            <MetricCard title="Avg Analysis Speed" value="4.2s" change={-12.5} icon={<Activity className="h-5 w-5" />} />
            <MetricCard title="System Health" value="100%" subtitle="TypeScript Strictly Typed" icon={<ShieldCheck className="h-5 w-5" />} />
          </div>
        </div>

        {/* Section 3 & 4: Recent Research & Market Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">Recent Research</h2>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">No Active Sessions</CardTitle>
                  <Badge variant="secondary">Modular Architecture</Badge>
                </div>
                <CardDescription>Research requests will be stored and listed here.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6E6E73]">Use the search component above to run an analysis.</p>
              </CardContent>
            </Card>
          </div>

          {/* Section 5: AI Agent Status */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">AI Agent Status</h2>
            <Card className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5F5F7]">
                <span className="text-sm font-medium text-[#1D1D1F]">Financial Modeling Agent</span>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5F5F7]">
                <span className="text-sm font-medium text-[#1D1D1F]">Transcript Parser Agent</span>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5F5F7]">
                <span className="text-sm font-medium text-[#1D1D1F]">Report Synthesizer Agent</span>
                <Badge variant="default">Standby</Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
