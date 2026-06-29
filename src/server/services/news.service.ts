import { NewsArticle } from '@/types/news';
import { newsRepository, INewsRepository } from '../repositories/news.repository';

export class NewsService {
  constructor(private repo: INewsRepository = newsRepository) {}

  async getCompanyNews(ticker: string, limit?: number): Promise<NewsArticle[]> {
    return this.repo.fetchNewsForTicker(ticker, limit);
  }
}

export const newsService = new NewsService();
