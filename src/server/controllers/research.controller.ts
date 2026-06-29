import { NextRequest, NextResponse } from 'next/server';
import { investiqMultiAgentGraph, InvestIQMultiAgentGraph } from '../agents/investiq.graph';
import { formatSuccessResponse, formatErrorResponse } from '../middleware/response.formatter';

export class ResearchController {
  constructor(private graph: InvestIQMultiAgentGraph = investiqMultiAgentGraph) {}

  async start(req: NextRequest): Promise<NextResponse> {
    try {
      const body = await req.json().catch(() => ({}));
      const { searchParams } = new URL(req.url);
      const ticker = body.ticker || searchParams.get('ticker') || 'AAPL';

      const state = await this.graph.execute(ticker);
      return formatSuccessResponse(state, 'LangGraph Multi-Agent execution completed');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getStatus(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const researchId = searchParams.get('id') || 'res-status';
      return formatSuccessResponse({ researchId, status: 'COMPLETED', progress: 100 }, 'Research status retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getReport(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const ticker = searchParams.get('ticker') || 'AAPL';
      const state = await this.graph.execute(ticker);
      return formatSuccessResponse(state, 'LangGraph Multi-Agent state retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }
}

export const researchController = new ResearchController();
