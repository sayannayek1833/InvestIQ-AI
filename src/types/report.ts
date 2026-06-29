/**
 * Investment report output structure
 */
export type RecommendationType = 'BUY' | 'STRONG_BUY' | 'HOLD' | 'SELL' | 'STRONG_SELL';

export interface ReportSection {
  title: string;
  content: string;
  highlights: string[];
}

export interface InvestmentReport {
  id: string;
  researchId: string;
  ticker: string;
  companyName: string;
  recommendation: RecommendationType;
  targetPrice: number;
  currentPrice: number;
  upsidePotentialPercentage: number;
  executiveSummary: string;
  keyCatalysts: string[];
  riskFactors: string[];
  sections: ReportSection[];
  generatedAt: string;
}
