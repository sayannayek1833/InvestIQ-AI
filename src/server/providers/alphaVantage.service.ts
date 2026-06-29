import { httpClient } from '../http/httpClient';
import { serverEnv } from '../config/env.config';
import { SERVER_CONFIG } from '../config/server.config';
import { serverLogger } from '../logger/server.logger';

export interface AlphaVantageStatement {
  fiscalDateEnding: string;
  totalRevenue?: string;
  netIncome?: string;
  grossProfit?: string;
  operatingIncome?: string;
}

export class AlphaVantageService {
  private apiKey = serverEnv.ALPHA_VANTAGE_API_KEY;
  private baseUrl = SERVER_CONFIG.externalApiUrls.alphaVantage;

  async getIncomeStatement(ticker: string): Promise<AlphaVantageStatement[] | null> {
    if (!this.apiKey) return null;
    try {
      const data = await httpClient.get<{ annualReports?: AlphaVantageStatement[] }>(this.baseUrl, {
        params: { function: 'INCOME_STATEMENT', symbol: ticker, apikey: this.apiKey },
      });
      return data?.annualReports || null;
    } catch (err) {
      serverLogger.warn(`[AlphaVantageService] Income statement fetch failed for ${ticker}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }
}

export const alphaVantageService = new AlphaVantageService();
