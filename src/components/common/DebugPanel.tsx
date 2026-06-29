'use client';

import React, { useState } from 'react';
import { Terminal, ChevronDown, Activity, Database, Clock, Server, Key } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TelemetryMetadata } from '@/server/services/dataNormalization.service';
import { cn } from '@/lib/utils';

export interface DebugPanelProps {
  ticker: string;
  telemetry?: TelemetryMetadata;
}

export function DebugPanel({ ticker, telemetry }: DebugPanelProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (!telemetry) return null;

  const cacheKey = `financial-data-${ticker}`;

  return (
    <Card className="w-full border-amber-200 bg-amber-50/20 dark:bg-amber-950/10">
      <CardHeader
        className="cursor-pointer pb-2 flex flex-row items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
          <Terminal className="h-5 w-5" />
          <CardTitle className="text-base font-mono">Developer Backend Telemetry Panel</CardTitle>
          <Badge variant="warning">Production Debug</Badge>
        </div>
        <ChevronDown className={cn('h-4 w-4 text-amber-700 transition-transform', isOpen && 'rotate-180')} />
      </CardHeader>

      {isOpen && (
        <CardContent className="pt-2 font-mono text-xs space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-3 rounded-xl bg-white/80 dark:bg-black/40 border border-amber-200/60">
            <div>
              <span className="text-[#6E6E73] block flex items-center gap-1"><Server className="h-3 w-3" /> Resolved Ticker</span>
              <span className="font-bold text-[#1D1D1F] dark:text-white">${ticker}</span>
            </div>
            <div>
              <span className="text-[#6E6E73] block flex items-center gap-1"><Activity className="h-3 w-3" /> Ingestion Provider</span>
              <span className="font-semibold text-[#0071E3]">{telemetry.providerUsed}</span>
            </div>
            <div>
              <span className="text-[#6E6E73] block flex items-center gap-1"><Clock className="h-3 w-3" /> Execution Latency</span>
              <span className="font-semibold text-emerald-600">{telemetry.apiLatencyMs} ms</span>
            </div>
            <div>
              <span className="text-[#6E6E73] block flex items-center gap-1"><Database className="h-3 w-3" /> Cache Isolation Key</span>
              <span className="font-semibold text-purple-600 flex items-center gap-1"><Key className="h-3 w-3" /> {cacheKey}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs px-1">
            <span className="text-[#6E6E73]">Financial API Endpoint: <strong className="text-[#1D1D1F] dark:text-white">{telemetry.financialStatus}</strong></span>
            <span className="text-[#6E6E73]">Cache Memory Status: <Badge variant={telemetry.cacheHit ? 'success' : 'secondary'} className="ml-1">{telemetry.cacheHit ? 'HIT (15m TTL)' : 'MISS (Live Ingestion)'}</Badge></span>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
