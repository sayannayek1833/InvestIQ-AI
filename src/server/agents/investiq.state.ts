import { Company } from '@/types/company';
import { FinancialData } from '@/types/financial';
import { NewsArticle } from '@/types/news';
import { CompanyFinancialData } from '../services/dataNormalization.service';
import { RecommendationType, RiskLevelType, SWOTAnalysis, AIResearchReportPayload } from '../services/researchAgent.service';

export interface AgentExecutionLog {
  agentName: string;
  executionTimeMs: number;
  status: 'SUCCESS' | 'FAILED' | 'SKIPPED';
  inputSummary: string;
  outputSummary: string;
  timestamp: string;
}

export interface AgentTimelineStep {
  agentName: string;
  label: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
}

export interface InvestIQGraphState {
  companyName: string;
  ticker: string;
  companyProfile?: Company;
  financialData?: FinancialData;
  companyFinancialData?: CompanyFinancialData;
  historicalPrices?: Array<{ timestamp: number; close: number }>;
  news?: NewsArticle[];
  analystRatings?: { targetMean: number; recommendationTrend: string };
  
  // Agent Outputs
  plannerOutput?: { executionPlan: string[] };
  companyResearchOutput?: { moat: string; businessModel: string; innovationScore: number };
  financialAnalysisOutput?: { solvencyRating: string; profitabilityScore: number; liquiditySummary: string };
  newsAnalysisOutput?: { positiveEvents: string[]; negativeEvents: string[]; eventSummary: string };
  sentimentAnalysisOutput?: { bullishScore: number; bearishScore: number; neutralScore: number; sentimentBias: string };
  riskAssessmentOutput?: { riskLevel: RiskLevelType; primaryRisks: string[] };
  competitorOutput?: { peerRank: string; competitiveStrengths: string[] };
  valuationOutput?: { status: 'UNDERVALUED' | 'FAIRLY_VALUED' | 'OVERVALUED'; targetPrice: number };
  
  // Synthesized Outputs
  investmentScore?: number;
  recommendation?: RecommendationType;
  confidence?: number;
  reasoning?: string;
  swot?: SWOTAnalysis;
  generatedReport?: AIResearchReportPayload;
  
  // System Telemetry
  agentLogs: AgentExecutionLog[];
  timelineSteps: AgentTimelineStep[];
  totalExecutionTimeMs: number;
}
