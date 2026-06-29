'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PageLayout } from '@/components/layout/PageLayout';
import { SearchBox } from '@/components/features/SearchBox';
import { CompanySuggestions } from '@/components/features/CompanySuggestions';
import { LoadingTimeline } from '@/components/placeholders/LoadingTimeline';
import { ChartPlaceholder } from '@/components/placeholders/ChartPlaceholder';
import { SkeletonLoader } from '@/components/placeholders/SkeletonLoader';
import { DebugPanel } from '@/components/common/DebugPanel';
import { AgentLogInspector } from '@/components/agents/AgentLogInspector';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/utils/currency';
import { formatPercentage } from '@/utils/percentage';
import { InvestIQGraphState } from '@/server/agents/investiq.state';
import { CheckCircle2, Download, ShieldAlert, TrendingUp, Zap, FileText, Share2, Award, ArrowUpRight, Bot } from 'lucide-react';

function ResearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || 'AAPL';
  const [loading, setLoading] = useState(false);
  const [graphState, setGraphState] = useState<InvestIQGraphState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchGraphState = async (ticker: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/research/report?ticker=${encodeURIComponent(ticker)}`);
      const json = await res.json();
      if (json.success && json.data) {
        setGraphState(json.data);
      } else {
        setError(json.message || 'LangGraph Multi-Agent execution failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error executing multi-agent graph');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/research/report?ticker=${encodeURIComponent(initialQuery)}`);
        const json = await res.json();
        if (isMounted) {
          if (json.success && json.data) {
            setGraphState(json.data);
          } else {
            setError(json.message || 'LangGraph Multi-Agent execution failed');
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Network error executing multi-agent graph');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [initialQuery]);

  const handleSearch = (ticker: string) => {
    fetchGraphState(ticker);
  };

  // Export functions
  const exportPDF = () => window.print();

  const exportMarkdown = () => {
    if (!graphState || !graphState.generatedReport) return;
    const rep = graphState.generatedReport;
    const mdContent = `# AI Equity Research Report: ${rep.companyName} ($${rep.ticker})
Generated At: ${rep.generatedAt}

## Executive Summary
**Recommendation**: ${rep.recommendation}
**Investment Score**: ${rep.investmentScore}/100
**Target Price**: $${rep.targetPrice} (Current: $${rep.currentPrice})

${rep.executiveSummary}
`;
    const blob = new Blob([mdContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rep.ticker}_LangGraph_Research.md`;
    a.click();
  };

  const exportJSON = () => {
    if (!graphState) return;
    const blob = new Blob([JSON.stringify(graphState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${graphState.ticker}_MultiAgent_State.json`;
    a.click();
  };

  const reportPayload = graphState?.generatedReport;
  const norm = reportPayload?.normalizedData;
  const fin = norm?.companyFinancialData;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white flex items-center gap-2.5">
            <Bot className="h-8 w-8 text-[#0071E3]" /> LangGraph Autonomous Multi-Agent Platform
          </h1>
          <p className="text-[#6E6E73] dark:text-gray-400 mt-1 text-base">10 specialized AI agents collaborating concurrently in parallel channels.</p>
        </div>
        {graphState && (
          <div className="flex items-center gap-2 print:hidden">
            <Button variant="secondary" size="sm" onClick={exportPDF} className="gap-1.5">
              <Download className="h-4 w-4" /> PDF
            </Button>
            <Button variant="secondary" size="sm" onClick={exportMarkdown} className="gap-1.5">
              <FileText className="h-4 w-4" /> Markdown
            </Button>
            <Button variant="secondary" size="sm" onClick={exportJSON} className="gap-1.5">
              <Share2 className="h-4 w-4" /> JSON State
            </Button>
          </div>
        )}
      </div>

      <div className="space-y-4 max-w-2xl mx-auto print:hidden">
        <SearchBox onSearch={handleSearch} />
        <CompanySuggestions onSelect={handleSearch} />
      </div>

      {loading ? (
        <div className="space-y-6">
          <Card className="p-6 bg-blue-50/40 border-blue-100 dark:bg-blue-950/20">
            <h3 className="font-semibold text-blue-900 dark:text-blue-300 text-sm mb-3">LangGraph Parallel Multi-Agent Channels</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Planner Agent</span>
              <span className="flex items-center gap-1.5 text-blue-600 animate-pulse"><Zap className="h-4 w-4" /> Company Research Channel</span>
              <span className="flex items-center gap-1.5 text-blue-600 animate-pulse"><Zap className="h-4 w-4" /> Financial Analysis Channel</span>
              <span className="flex items-center gap-1.5 text-blue-600 animate-pulse"><Zap className="h-4 w-4" /> Sentiment & Risk Parallel Agents</span>
              <span className="flex items-center gap-1.5 text-[#0071E3]"><Bot className="h-4 w-4" /> Decision Agent Synthesizing CIO Thesis</span>
              <span className="flex items-center gap-1.5 text-gray-400"><CheckCircle2 className="h-4 w-4" /> Report Generator pending</span>
            </div>
          </Card>
          <LoadingTimeline />
        </div>
      ) : error ? (
        <Card className="p-8 text-center border-rose-200 bg-rose-50/50">
          <CardHeader>
            <CardTitle className="text-rose-700">LangGraph Multi-Agent Execution Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-rose-600">{error}</p>
          </CardContent>
        </Card>
      ) : graphState && reportPayload && norm && fin ? (
        <div className="space-y-10 pt-2">
          {/* Developer Debug Telemetry */}
          <DebugPanel ticker={graphState.ticker} telemetry={norm.telemetry} />

          {/* Interactive Agent Log Inspector */}
          <AgentLogInspector logs={graphState.agentLogs} totalTimeMs={graphState.totalExecutionTimeMs} />

          {/* Company Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#E5E5EA]">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">{reportPayload.companyName}</h2>
                <span className="text-xl font-mono font-bold text-[#0071E3] bg-[#E8F2FF] dark:bg-blue-950 px-2.5 py-0.5 rounded-lg">${reportPayload.ticker}</span>
              </div>
              <p className="text-xs text-[#6E6E73] dark:text-gray-400 mt-1.5">
                {norm.profile.sector} • {norm.profile.industry} • Exchange: {fin.exchange}
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <div className="text-right">
                <span className="text-xs text-[#6E6E73] block">12M Target Price</span>
                <span className="text-2xl font-bold text-emerald-600">${reportPayload.targetPrice}</span>
              </div>
              <div className="text-right pl-4 border-l border-[#E5E5EA]">
                <span className="text-xs text-[#6E6E73] block">Upside Potential</span>
                <span className="text-xl font-bold text-[#0071E3]">+{reportPayload.upsidePotentialPercentage}%</span>
              </div>
            </div>
          </div>

          {/* AI INVESTMENT SUMMARY DASHBOARD */}
          <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center border-b border-slate-700/80 pb-6 mb-6">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">CIO Agent Recommendation</span>
                <span className="inline-block mt-2 px-4 py-1.5 rounded-full text-sm font-extrabold bg-[#0071E3] text-white shadow-md">
                  {reportPayload.recommendation.replace('_', ' ')}
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">Synthesized Score</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-amber-400">{reportPayload.investmentScore}</span>
                  <span className="text-xs text-slate-400">/ 100</span>
                </div>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">Agent Confidence</span>
                <span className="text-2xl font-bold text-emerald-400 block mt-1">{reportPayload.confidence}%</span>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">Risk Rating</span>
                <Badge variant={reportPayload.riskLevel === 'HIGH' ? 'danger' : 'warning'} className="mt-2 text-xs">
                  {reportPayload.riskLevel} RISK
                </Badge>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1.5"><Award className="h-4 w-4 text-amber-400" /> Multi-Agent Executive Thesis Summary</h4>
              <p className="text-sm text-slate-200 leading-relaxed font-sans">{reportPayload.executiveSummary}</p>
            </div>
          </Card>

          {/* Dynamic Financial Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-5">
                <span className="text-xs text-[#6E6E73] block font-medium">Market Price</span>
                <span className="text-xl font-bold text-[#1D1D1F] dark:text-white">{formatCurrency(fin.marketPrice)}</span>
                <span className="text-xs font-semibold block mt-1 text-[#34C759]">Beta {fin.beta.toFixed(2)}</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5">
                <span className="text-xs text-[#6E6E73] block font-medium">Market Cap</span>
                <span className="text-xl font-bold text-[#1D1D1F] dark:text-white">{formatCurrency(fin.marketCap, 'USD', true)}</span>
                <span className="text-xs text-[#6E6E73] block mt-1">Total Enterprise Value</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5">
                <span className="text-xs text-[#6E6E73] block font-medium">Trailing P/E</span>
                <span className="text-xl font-bold text-[#1D1D1F] dark:text-white">{fin.peRatio.toFixed(2)}x</span>
                <span className="text-xs text-[#6E6E73] block mt-1">EPS ${fin.eps.toFixed(2)}</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5">
                <span className="text-xs text-[#6E6E73] block font-medium">Operating Margin</span>
                <span className="text-xl font-bold text-[#1D1D1F] dark:text-white">{formatPercentage(fin.operatingMargin * 100)}</span>
                <span className="text-xs text-[#6E6E73] block mt-1">ROE {formatPercentage(fin.roe * 100)}</span>
              </CardContent>
            </Card>
          </div>

          {/* SWOT Grid */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white flex items-center gap-2"><TrendingUp className="h-5 w-5 text-[#0071E3]" /> Strategic SWOT Matrix Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-emerald-200 bg-emerald-50/30 dark:bg-emerald-950/10">
                <CardHeader><CardTitle className="text-emerald-700 dark:text-emerald-400 text-base">Strengths (Internal)</CardTitle></CardHeader>
                <CardContent className="text-xs space-y-2">{reportPayload.swot.strengths.map((s: string, i: number) => <p key={i} className="flex items-start gap-1.5"><ArrowUpRight className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" /> {s}</p>)}</CardContent>
              </Card>
              <Card className="border-amber-200 bg-amber-50/30 dark:bg-amber-950/10">
                <CardHeader><CardTitle className="text-amber-700 dark:text-amber-400 text-base">Weaknesses (Internal)</CardTitle></CardHeader>
                <CardContent className="text-xs space-y-2">{reportPayload.swot.weaknesses.map((w: string, i: number) => <p key={i} className="flex items-start gap-1.5"><ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" /> {w}</p>)}</CardContent>
              </Card>
              <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-950/10">
                <CardHeader><CardTitle className="text-blue-700 dark:text-blue-400 text-base">Opportunities (External)</CardTitle></CardHeader>
                <CardContent className="text-xs space-y-2">{reportPayload.swot.opportunities.map((o: string, i: number) => <p key={i} className="flex items-start gap-1.5"><Zap className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" /> {o}</p>)}</CardContent>
              </Card>
              <Card className="border-rose-200 bg-rose-50/30 dark:bg-rose-950/10">
                <CardHeader><CardTitle className="text-rose-700 dark:text-rose-400 text-base">Threats (External)</CardTitle></CardHeader>
                <CardContent className="text-xs space-y-2">{reportPayload.swot.threats.map((t: string, i: number) => <p key={i} className="flex items-start gap-1.5"><ShieldAlert className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" /> {t}</p>)}</CardContent>
              </Card>
            </div>
          </div>

          {/* Dynamic Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ChartPlaceholder type="stock" title={`${reportPayload.ticker} Trailing Stock Performance`} historicalSeries={norm.historicalData} ticker={reportPayload.ticker} />
            <ChartPlaceholder type="revenue" title={`${reportPayload.ticker} Revenue Growth Curve`} revenueValue={fin.revenue} ticker={reportPayload.ticker} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function ResearchPage() {
  return (
    <PageLayout>
      <Suspense fallback={<SkeletonLoader />}>
        <ResearchContent />
      </Suspense>
    </PageLayout>
  );
}
