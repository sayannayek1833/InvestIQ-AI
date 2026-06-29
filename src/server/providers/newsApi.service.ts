import { httpClient } from '../http/httpClient';
import { serverEnv } from '../config/env.config';
import { SERVER_CONFIG } from '../config/server.config';
import { serverLogger } from '../logger/server.logger';

export interface NewsApiArticle {
  source?: { id?: string; name?: string };
  author?: string;
  title?: string;
  description?: string;
  url?: string;
  publishedAt?: string;
  content?: string;
}

export class NewsAPIService {
  private apiKey = serverEnv.NEWS_API_KEY;
  private baseUrl = SERVER_CONFIG.externalApiUrls.newsApi;

  async getCompanyNews(query: string): Promise<NewsApiArticle[] | null> {
    if (!this.apiKey) return null;
    try {
      const url = `${this.baseUrl}/everything`;
      const data = await httpClient.get<{ articles?: NewsApiArticle[] }>(url, {
        params: { q: query, sortBy: 'publishedAt', pageSize: 10, apiKey: this.apiKey },
      });
      return data?.articles || null;
    } catch (err) {
      serverLogger.warn(`[NewsAPIService] News fetch failed for ${query}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }
}

export const newsApiService = new NewsAPIService();
