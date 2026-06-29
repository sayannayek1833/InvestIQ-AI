import { NewsArticle } from '@/types/news';
import { marketDataService, MarketDataService } from '../services/marketData.service';

export interface INewsRepository {
  fetchNewsForTicker(ticker: string, limit?: number): Promise<NewsArticle[]>;
}

export class NewsRepository implements INewsRepository {
  constructor(private marketData: MarketDataService = marketDataService) {}

  async fetchNewsForTicker(ticker: string, limit = 5): Promise<NewsArticle[]> {
    const payload = await this.marketData.getMarketData(ticker);
    return payload.news.slice(0, limit);
  }
}

export const newsRepository = new NewsRepository();
