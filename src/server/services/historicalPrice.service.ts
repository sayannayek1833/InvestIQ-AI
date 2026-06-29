import { yahooFinanceService, YahooFinanceService } from '../providers/yahooFinance.service';

export class HistoricalPriceService {
  constructor(private yahoo: YahooFinanceService = yahooFinanceService) {}

  async getHistoricalSeries(ticker: string): Promise<Array<{ timestamp: number; close: number }>> {
    const series = await this.yahoo.getHistoricalChart(ticker);
    return series || [];
  }
}

export const historicalPriceService = new HistoricalPriceService();
