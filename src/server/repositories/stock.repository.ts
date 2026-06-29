import { marketDataService, MarketDataService } from '../services/marketData.service';

export interface StockQuote {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high52Week: number;
  low52Week: number;
  timestamp: string;
}

export interface IStockRepository {
  fetchQuote(ticker: string): Promise<StockQuote>;
}

export class StockRepository implements IStockRepository {
  constructor(private marketData: MarketDataService = marketDataService) {}

  async fetchQuote(ticker: string): Promise<StockQuote> {
    const payload = await this.marketData.getMarketData(ticker);
    return payload.stock;
  }
}

export const stockRepository = new StockRepository();
