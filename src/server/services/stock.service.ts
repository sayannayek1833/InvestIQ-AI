import { stockRepository, IStockRepository, StockQuote } from '../repositories/stock.repository';

export class StockService {
  constructor(private repo: IStockRepository = stockRepository) {}

  async getQuote(ticker: string): Promise<StockQuote> {
    return this.repo.fetchQuote(ticker);
  }
}

export const stockService = new StockService();
