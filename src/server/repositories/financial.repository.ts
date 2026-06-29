import { FinancialData } from '@/types/financial';
import { marketDataService, MarketDataService } from '../services/marketData.service';

export interface IFinancialRepository {
  fetchFinancials(ticker: string): Promise<FinancialData>;
}

export class FinancialRepository implements IFinancialRepository {
  constructor(private marketData: MarketDataService = marketDataService) {}

  async fetchFinancials(ticker: string): Promise<FinancialData> {
    const payload = await this.marketData.getMarketData(ticker);
    return payload.financials;
  }
}

export const financialRepository = new FinancialRepository();
