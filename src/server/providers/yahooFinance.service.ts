import { httpClient } from '../http/httpClient';
import { serverLogger } from '../logger/server.logger';

export interface YahooQuoteResult {
  symbol: string;
  shortName?: string;
  longName?: string;
  exchange?: string;
  currency?: string;
  sector?: string;
  industry?: string;
  regularMarketPrice?: number;
  regularMarketChange?: number;
  regularMarketChangePercent?: number;
  regularMarketVolume?: number;
  averageDailyVolume10Day?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  marketCap?: number;
  enterpriseValue?: number;
  trailingPE?: number;
  forwardPE?: number;
  priceToBook?: number;
  epsTrailingTwelveMonths?: number;
  dividendYield?: number;
  totalRevenue?: number;
  netIncomeToCommon?: number;
  operatingMargins?: number;
  grossMargins?: number;
  ebitda?: number;
  returnOnEquity?: number;
  returnOnAssets?: number;
  freeCashflow?: number;
  operatingCashflow?: number;
  totalDebt?: number;
  totalAssets?: number;
  currentRatio?: number;
  quickRatio?: number;
  beta?: number;
}

export class YahooFinanceService {
  private baseUrls = [
    'https://query1.finance.yahoo.com',
    'https://query2.finance.yahoo.com',
  ];

  async getQuote(ticker: string): Promise<YahooQuoteResult | null> {
    const formattedTicker = ticker.toUpperCase();

    // Strategy 1: v7 finance quote
    for (const baseUrl of this.baseUrls) {
      try {
        const url = `${baseUrl}/v7/finance/quote?symbols=${encodeURIComponent(formattedTicker)}`;
        serverLogger.debug(`[YahooFinanceService] Fetching quote from ${url}`);

        const data = await httpClient.get<{ quoteResponse?: { result?: YahooQuoteResult[] } }>(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json',
          },
        });

        const result = data?.quoteResponse?.result?.[0];
        if (result && (result.regularMarketPrice || result.marketCap)) {
          serverLogger.info(`[YahooFinanceService] Successfully fetched v7 quote for ${formattedTicker}`);
          return result;
        }
      } catch (err) {
        serverLogger.warn(`[YahooFinanceService] v7 quote fetch failed on ${baseUrl} for ${formattedTicker}: ${err instanceof Error ? err.message : err}`);
      }
    }

    // Strategy 2: v10 quoteSummary fallback
    for (const baseUrl of this.baseUrls) {
      try {
        const modules = 'price,summaryDetail,financialData,defaultKeyStatistics,assetProfile';
        const url = `${baseUrl}/v10/finance/quoteSummary/${encodeURIComponent(formattedTicker)}?modules=${modules}`;
        serverLogger.debug(`[YahooFinanceService] Fetching quoteSummary from ${url}`);

        const data = await httpClient.get<{
          quoteSummary?: {
            result?: Array<{
              price?: Record<string, { raw?: number; fmt?: string; currency?: string }>;
              summaryDetail?: Record<string, { raw?: number; fmt?: string }>;
              financialData?: Record<string, { raw?: number; fmt?: string }>;
              defaultKeyStatistics?: Record<string, { raw?: number; fmt?: string }>;
              assetProfile?: { sector?: string; industry?: string; longBusinessSummary?: string };
            }>;
          };
        }>(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
        });

        const res = data?.quoteSummary?.result?.[0];
        if (res) {
          const priceObj = res.price || {};
          const summaryObj = res.summaryDetail || {};
          const finObj = res.financialData || {};
          const statsObj = res.defaultKeyStatistics || {};
          const profileObj = res.assetProfile || {};

          const extracted: YahooQuoteResult = {
            symbol: formattedTicker,
            longName: (priceObj.longName as unknown as string) || (priceObj.shortName as unknown as string) || `${formattedTicker} Corp`,
            currency: (priceObj.currency as unknown as string) || 'USD',
            sector: profileObj.sector || 'Technology',
            industry: profileObj.industry || 'Financial Services',
            regularMarketPrice: priceObj.regularMarketPrice?.raw || summaryObj.regularMarketPrice?.raw,
            regularMarketChange: priceObj.regularMarketChange?.raw,
            regularMarketChangePercent: priceObj.regularMarketChangePercent?.raw,
            regularMarketVolume: priceObj.regularMarketVolume?.raw || summaryObj.volume?.raw,
            marketCap: summaryObj.marketCap?.raw || priceObj.marketCap?.raw,
            trailingPE: summaryObj.trailingPE?.raw,
            forwardPE: summaryObj.forwardPE?.raw,
            priceToBook: statsObj.priceToBook?.raw,
            epsTrailingTwelveMonths: statsObj.trailingEps?.raw,
            totalRevenue: finObj.totalRevenue?.raw,
            netIncomeToCommon: finObj.operatingCashflow?.raw,
            operatingMargins: finObj.operatingMargins?.raw,
            grossMargins: finObj.grossMargins?.raw,
            freeCashflow: finObj.freeCashflow?.raw,
            totalDebt: finObj.totalDebt?.raw,
            beta: summaryObj.beta?.raw || statsObj.beta?.raw,
          };

          if (extracted.regularMarketPrice || extracted.marketCap) {
            serverLogger.info(`[YahooFinanceService] Successfully parsed v10 quoteSummary for ${formattedTicker}`);
            return extracted;
          }
        }
      } catch (err) {
        serverLogger.warn(`[YahooFinanceService] v10 quoteSummary fetch failed on ${baseUrl} for ${formattedTicker}: ${err instanceof Error ? err.message : err}`);
      }
    }

    serverLogger.error(`[YahooFinanceService] All fetch strategies failed for ${formattedTicker}`);
    return null;
  }

  async getHistoricalChart(ticker: string, range = '1y', interval = '1mo'): Promise<Array<{ timestamp: number; close: number }> | null> {
    const formattedTicker = ticker.toUpperCase();
    for (const baseUrl of this.baseUrls) {
      try {
        const url = `${baseUrl}/v8/finance/chart/${encodeURIComponent(formattedTicker)}?range=${range}&interval=${interval}`;
        const data = await httpClient.get<{
          chart?: {
            result?: Array<{
              timestamp?: number[];
              indicators?: { quote?: Array<{ close?: number[] }> };
            }>;
          };
        }>(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
        });

        const res = data?.chart?.result?.[0];
        if (res?.timestamp && res?.indicators?.quote?.[0]?.close) {
          const timestamps = res.timestamp;
          const closes = res.indicators.quote[0].close;

          const points = timestamps
            .map((ts, idx) => ({
              timestamp: ts * 1000,
              close: closes[idx] || 0,
            }))
            .filter((p) => p.close > 0);

          if (points.length > 0) {
            return points;
          }
        }
      } catch (err) {
        serverLogger.warn(`[YahooFinanceService] Chart fetch failed on ${baseUrl} for ${formattedTicker}: ${err instanceof Error ? err.message : err}`);
      }
    }
    return null;
  }
}

export const yahooFinanceService = new YahooFinanceService();
