import { investiqMultiAgentGraph, InvestIQMultiAgentGraph } from '../agents/investiq.graph';
import { NormalizedDataPayload } from './dataNormalization.service';
import { serverLogger } from '../logger/server.logger';

export type RecommendationType = 'STRONG_BUY' | 'BUY' | 'HOLD' | 'SELL' | 'STRONG_SELL';
export type RiskLevelType = 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface AIResearchReportPayload {
  researchId: string;
  ticker: string;
  companyName: string;
  recommendation: RecommendationType;
  investmentScore: number;
  confidence: number;
  riskLevel: RiskLevelType;
  investmentHorizon: string;
  targetPrice: number;
  currentPrice: number;
  upsidePotentialPercentage: number;
  reasonsToBuy: string[];
  reasonsToAvoid: string[];
  keyCatalysts: string[];
  majorRisks: string[];
  swot: SWOTAnalysis;
  executiveSummary: string;
  sections: Array<{ id: string; title: string; content: string }>;
  generatedAt: string;
  normalizedData: NormalizedDataPayload;
}

export class ResearchAgentService {
  constructor(private graph: InvestIQMultiAgentGraph = investiqMultiAgentGraph) {}

  async generateReport(inputTicker: string): Promise<AIResearchReportPayload> {
    serverLogger.info(`[ResearchAgentService] Delegating report generation to LangGraph Multi-Agent Engine for ${inputTicker}`);
    const state = await this.graph.execute(inputTicker);
    return state.generatedReport!;
  }
}

export const researchAgentService = new ResearchAgentService();
