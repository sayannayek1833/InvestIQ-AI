import { Research } from '@/types/research';
import { InvestmentReport } from '@/types/report';

export class ResearchService {
  async startResearch(ticker: string, query?: string): Promise<Research> {
    const id = `res-${Date.now()}`;
    const formattedTicker = ticker.toUpperCase();
    return {
      id,
      ticker: formattedTicker,
      query: query || `Comprehensive investment analysis on ${formattedTicker}`,
      status: 'analyzing',
      progressPercentage: 25,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      summary: `Initiated autonomous multi-agent graph execution for ${formattedTicker}.`,
    };
  }

  async getStatus(researchId: string): Promise<Research> {
    return {
      id: researchId,
      ticker: 'AAPL',
      query: 'Comprehensive investment analysis on AAPL',
      status: 'completed',
      progressPercentage: 100,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      summary: 'Research session synthesized.',
    };
  }

  async getReport(researchId: string): Promise<InvestmentReport> {
    return {
      id: `rep-${researchId}`,
      researchId,
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      recommendation: 'BUY',
      targetPrice: 245.0,
      currentPrice: 224.5,
      upsidePotentialPercentage: 9.1,
      executiveSummary: 'Apple exhibits robust ecosystem growth with services margin expansion.',
      keyCatalysts: ['GenAI iPhone refresh', 'Services growth'],
      riskFactors: ['Consumer spending volatility'],
      sections: [],
      generatedAt: new Date().toISOString(),
    };
  }
}

export const researchService = new ResearchService();
