'use client';

import React, { useState } from 'react';
import { Bot, ChevronRight, Clock, CheckCircle2, Terminal, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AgentExecutionLog } from '@/server/agents/investiq.state';
import { cn } from '@/lib/utils';

export interface AgentLogInspectorProps {
  logs: AgentExecutionLog[];
  totalTimeMs: number;
}

export function AgentLogInspector({ logs, totalTimeMs }: AgentLogInspectorProps) {
  const [selectedAgent, setSelectedAgent] = useState<AgentExecutionLog | null>(logs[0] || null);

  if (!logs || logs.length === 0) return null;

  return (
    <Card className="w-full border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900/50">
      <CardHeader className="pb-3 border-b border-slate-200 dark:border-slate-800 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-[#0071E3]" />
          <CardTitle className="text-base font-semibold text-[#1D1D1F] dark:text-white">
            LangGraph Autonomous Multi-Agent Inspector
          </CardTitle>
          <Badge variant="default" className="text-xs">{logs.length} Agents Active</Badge>
        </div>
        <span className="text-xs font-mono text-[#6E6E73] flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> Total Pipeline: {totalTimeMs}ms
        </span>
      </CardHeader>

      <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Agent Selectable List */}
        <div className="md:col-span-4 space-y-1.5 max-h-80 overflow-y-auto pr-1">
          {logs.map((log) => {
            const isSelected = selectedAgent?.agentName === log.agentName;
            return (
              <button
                key={log.agentName}
                onClick={() => setSelectedAgent(log)}
                className={cn(
                  'flex items-center justify-between w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all border',
                  isSelected
                    ? 'bg-white dark:bg-slate-800 border-[#0071E3] text-[#0071E3] shadow-xs'
                    : 'bg-transparent border-transparent text-[#6E6E73] hover:bg-white/60 dark:hover:bg-slate-800/60'
                )}
              >
                <div className="flex items-center gap-2 truncate">
                  <Bot className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{log.agentName}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 shrink-0">
                  <span>{log.executionTimeMs}ms</span>
                  <ChevronRight className="h-3 w-3" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Agent Inspector Details */}
        <div className="md:col-span-8 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 font-mono text-xs">
          {selectedAgent ? (
            <>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="font-bold text-sm text-[#1D1D1F] dark:text-white flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[#0071E3]" /> {selectedAgent.agentName}
                  </h4>
                  <span className="text-[11px] text-slate-400 block mt-0.5">{selectedAgent.timestamp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={selectedAgent.status === 'SUCCESS' ? 'success' : 'danger'}>
                    {selectedAgent.status === 'SUCCESS' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <ShieldAlert className="h-3 w-3 mr-1" />}
                    {selectedAgent.status}
                  </Badge>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                    {selectedAgent.executionTimeMs}ms
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">Agent Input Prompt Payload</span>
                <p className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                  {selectedAgent.inputSummary}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">State Mutation & Output Summary</span>
                <p className="p-2.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 text-[#0071E3] leading-relaxed text-[11px]">
                  {selectedAgent.outputSummary}
                </p>
              </div>
            </>
          ) : (
            <p className="text-slate-400 text-center py-8">Select an agent to inspect state transitions.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
