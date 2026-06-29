import { NextRequest, NextResponse } from 'next/server';
import { marketDataService, MarketDataService } from '../services/marketData.service';
import { formatSuccessResponse, formatErrorResponse } from '../middleware/response.formatter';
import { companyProfileQuerySchema, tickerSchema } from '../validators/request.validators';

export class CompanyController {
  constructor(private marketData: MarketDataService = marketDataService) {}

  async search(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const query = searchParams.get('q') || 'AAPL';
      const data = await this.marketData.getMarketData(query);
      return formatSuccessResponse(data, 'Company search executed');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getProfile(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const ticker = searchParams.get('ticker') || '';
      const validated = companyProfileQuerySchema.parse({ ticker });
      const data = await this.marketData.getMarketData(validated.ticker);
      return formatSuccessResponse(data, 'Full market data payload retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getFinancials(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const ticker = searchParams.get('ticker') || '';
      const validatedTicker = tickerSchema.parse(ticker);
      const data = await this.marketData.getMarketData(validatedTicker);
      return formatSuccessResponse(data.financials, 'Financial data retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getNews(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const ticker = searchParams.get('ticker') || '';
      const validatedTicker = tickerSchema.parse(ticker);
      const data = await this.marketData.getMarketData(validatedTicker);
      return formatSuccessResponse(data.news, 'Company news retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }

  async getStock(req: NextRequest): Promise<NextResponse> {
    try {
      const { searchParams } = new URL(req.url);
      const ticker = searchParams.get('ticker') || '';
      const validatedTicker = tickerSchema.parse(ticker);
      const data = await this.marketData.getMarketData(validatedTicker);
      return formatSuccessResponse(data.stock, 'Stock quote retrieved');
    } catch (error) {
      return formatErrorResponse(error);
    }
  }
}

export const companyController = new CompanyController();
