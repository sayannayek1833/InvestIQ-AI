/**
 * LangGraph Agent state and memory contracts
 */
export interface AgentLog {
  timestamp: string;
  agentName: string;
  message: string;
  level: 'info' | 'warn' | 'error';
}

export interface AgentState {
  researchId: string;
  ticker: string;
  activeAgent: string;
  messages: Array<{ role: string; content: string }>;
  logs: AgentLog[];
  isComplete: boolean;
  error?: string;
}
