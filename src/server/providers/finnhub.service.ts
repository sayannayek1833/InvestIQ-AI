import { httpClient } from '../http/httpClient';
import { serverEnv } from '../config/env.config';
import { SERVER_CONFIG } from '../config/server.config';
import { serverLogger } from '../logger/server.logger';

export interface FinnhubTarget {
  targetHigh?: number;
  targetLow?: number;
  targetMean?: number;
  targetMedian?: number;
}

export interface FinnhubRecommendation {
  buy?: number;
  hold?: number;
  sell?: number;
  strongBuy?: number;
  strongSell?: number;
  period?: string;
}

export interface FinnhubNewsItem {
  category?: string;
  datetime?: number;
  headline?: string;
  id?: number;
  image?: string;
  related?: string;
  source?: string;
  summary?: string;
  url?: string;
}

export interface FinnhubProfile2 {
  country?: string;
  currency?: string;
  exchange?: string;
  name?: string;
  ticker?: string;
  marketCapitalization?: number;
  finnhubIndustry?: string;
  logo?: string;
  weburl?: string;
}

export interface FinnhubMetric {
  metric?: Record<string, number>;
}

export class FinnhubService {
  private apiKey = serverEnv.FINNHUB_API_KEY;
  private baseUrl = SERVER_CONFIG.externalApiUrls.finnhub;

  async getCompanyProfile2(ticker: string): Promise<FinnhubProfile2 | null> {
    if (!this.apiKey) return null;
    try {
      const url = `${this.baseUrl}/stock/profile2`;
      return await httpClient.get<FinnhubProfile2>(url, {
        params: { symbol: ticker, token: this.apiKey },
      });
    } catch (err) {
      serverLogger.warn(`[FinnhubService] Profile2 fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }

  async getBasicMetrics(ticker: string): Promise<FinnhubMetric | null> {
    if (!this.apiKey) return null;
    try {
      const url = `${this.baseUrl}/stock/metric`;
      return await httpClient.get<FinnhubMetric>(url, {
        params: { symbol: ticker, metric: 'all', token: this.apiKey },
      });
    } catch (err) {
      serverLogger.warn(`[FinnhubService] Metric fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }

  async getPriceTarget(ticker: string): Promise<FinnhubTarget | null> {
    if (!this.apiKey) return null;
    try {
      const url = `${this.baseUrl}/stock/price-target`;
      return await httpClient.get<FinnhubTarget>(url, {
        params: { symbol: ticker, token: this.apiKey },
      });
    } catch (err) {
      serverLogger.warn(`[FinnhubService] Target fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }

  async getRecommendations(ticker: string): Promise<FinnhubRecommendation[] | null> {
    if (!this.apiKey) return null;
    try {
      const url = `${this.baseUrl}/stock/recommendation`;
      return await httpClient.get<FinnhubRecommendation[]>(url, {
        params: { symbol: ticker, token: this.apiKey },
      });
    } catch (err) {
      serverLogger.warn(`[FinnhubService] Recommendation fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }

  async getCompanyNews(ticker: string): Promise<FinnhubNewsItem[] | null> {
    if (!this.apiKey) return null;
    try {
      const today = new Date().toISOString().split('T')[0];
      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      const url = `${this.baseUrl}/company-news`;
      return await httpClient.get<FinnhubNewsItem[]>(url, {
        params: { symbol: ticker, from: monthAgo, to: today, token: this.apiKey },
      });
    } catch (err) {
      serverLogger.warn(`[FinnhubService] News fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }
}

export const finnhubService = new FinnhubService();
